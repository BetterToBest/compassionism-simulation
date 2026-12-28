"""manage.py RUNNER_COMMIT [--dry] [--max=N] [--hold] --keep DIR: the lagging-pay study as private Kaggle notebooks, one at a time unless --max=2.

Kaggle holds the state: sixteen slices (part D at 20 and 40 years in three environments; part M at 20 and 40 years, part S at 20, in three environments; part H, the price history, at 21), each a notebook named clag-<part>-<env>-<years>-<first seed>[-r<n>],
whose output holds one file per 50 seeds. Each call reads every slice, reports the pieces done, and starts the next unfinished slices while
fewer than --max of its own notebooks run. It counts only its own: Kaggle allows two at once in all, so agree the slots with the other studies first. A slice that ends with no new piece twice stops the study (exit 3).
Kaggle refuses the call that lists a notebook's output for hours after a burst, so each finished notebook is listed and downloaded once, into DIR/<notebook>, and read
from there afterwards. If the call is refused, that slice waits for a later run of this script and the others go on.
The Kaggle credential is added by the session's proxy (no key in this file)."""
import json, os, re, sys, time, urllib.error, urllib.request

API, USER, LIMIT, MAX_RUNNING, TRIES = "https://www.kaggle.com/api/v1", "bettertobestresearch", "11.3", 1, 4
SLICES = [("M", "ref", "20"), ("H", "his", "21")] + [("D", e, "20") for e in ("ref", "adv", "str")] + [(p, e, y) for p, y in (("M", "20"), ("S", "20"), ("M", "40")) for e in ("ref", "adv", "str") if (p, e, y) != ("M", "ref", "20")] + [("D", e, "40") for e in ("ref", "adv", "str")]
RUNNER, DRY = sys.argv[1], "--dry" in sys.argv
MAX_RUNNING = min(2, max([MAX_RUNNING] + [int(a[6:]) for a in sys.argv if a.startswith("--max=")]))
HOLD = "--hold" in sys.argv      # make no output call at all (another study is using the account's allowance)
KEEP = sys.argv[sys.argv.index("--keep") + 1]
assert re.fullmatch(r"[0-9a-f]{40}", RUNNER)


def call(path, body=None):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body else None, headers={"Content-Type": "application/json"})
    for i in range(5):
        try:
            return json.loads(urllib.request.urlopen(req, timeout=60).read())
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503) and "/kernels/output" not in path and i < 4 and body is None:
                time.sleep(20 * (i + 1))
                continue
            raise


def status(slug):
    """the notebook's status, or None where Kaggle has no such notebook (it answers 403 or 404)"""
    try:
        return call(f"/kernels/status?userName={USER}&kernelSlug={slug}").get("status", "").lower().split(".")[-1]
    except urllib.error.HTTPError as e:
        if e.code in (403, 404):
            return None
        raise


def outputs(slug):
    files, token = [], ""
    while True:
        r = call(f"/kernels/output?userName={USER}&kernelSlug={slug}&pageSize=100" + (f"&pageToken={token}" if token else ""))
        files += r.get("files", [])
        token = r.get("nextPageToken") or ""
        if not token:
            return files


def fetch(slug):
    """the names of a finished notebook's output files, downloaded into KEEP the first time; None where Kaggle refuses the listing"""
    d, mark = os.path.join(KEEP, slug), os.path.join(KEEP, slug, "FILES.json")
    if not os.path.exists(mark):
        if HOLD:
            return None
        try:
            files = outputs(slug)
        except urllib.error.HTTPError as e:
            if e.code == 429:
                return None
            raise
        os.makedirs(d, exist_ok=True)
        for f in files:
            with open(os.path.join(d, os.path.basename(f["fileName"])), "wb") as o:
                o.write(urllib.request.urlopen(f["url"], timeout=300).read())
        with open(mark, "w") as o:      # written last: a download that was cut off is done again
            json.dump([f["fileName"] for f in files], o)
    with open(mark) as i:
        return json.load(i)


def push(p, e, y, first, slug):
    text = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "notebook.py")).read()
    for k, v in dict(PART=p, ENV=e, YEARS=y, FIRST=str(first), RUNNER=RUNNER, LIMIT=LIMIT).items():
        text = text.replace(f"@{k}@", v)
    return call("/kernels/push", {"slug": f"{USER}/{slug}", "newTitle": slug, "text": text, "language": "python", "kernelType": "script", "isPrivate": True,
                                  "enableGpu": False, "enableTpu": False, "enableInternet": True, "datasetDataSources": [], "competitionDataSources": [],
                                  "kernelDataSources": [], "categoryIds": []})


running, todo, halt, done_all = 0, [], [], 0
for p, e, y in SLICES:
    done, busy, refused, first, empty = set(), False, False, 1, 0
    while True:   # follow the slice's notebooks in the order they were started: each begins at the first missing seed
        slug, st, r = "", None, 0
        for r in range(1, TRIES + 1):
            slug = f"clag-{p.lower()}-{e}-{y}-{first}" + (f"-r{r}" if r > 1 else "")
            st = status(slug)
            if st is None:
                break
            if st in ("queued", "running"):
                busy = True
                break
            names = fetch(slug)
            if names is None:
                refused = True
                break
            got = {int(m.group(1)) for f in names if (m := re.search(rf"lag-{p}-{e}-{y}-(\d+)\.json\.gz$", f))}
            if got:
                done |= got
                break
            empty += 1
        left = [a for a in range(1, 501, 50) if a not in done]
        if busy or refused or st is None or not left or empty >= 2 or left[0] == first:
            break
        first = left[0]
    done_all += len(done)
    running += busy
    print(f"{p} {e} {y}: {len(done)}/10 pieces" + (f", {slug} {st}" if busy else f", {slug} finished; its output is not listed yet (refused by Kaggle, or --hold)" if refused else ""))
    if empty >= 2:
        halt.append(f"{p} {e} {y}: two notebooks from seed {first} saved nothing")
    elif len(done) < 10 and not busy and not refused:
        todo.append((p, e, y, first, slug))
print(f"pieces {done_all} of 160; notebooks running {running}")
if halt:
    print("HALT, nothing pushed:", "; ".join(halt))
    sys.exit(3)
if done_all == 160:
    print("ALL DONE")
for p, e, y, first, slug in todo[:max(0, MAX_RUNNING - running)]:
    print("would push" if DRY else "push", slug)
    if not DRY:
        r = push(p, e, y, first, slug)
        print("  ", {k: r.get(k) for k in ("ref", "url", "versionNumber", "error")})
        if r.get("error"):
            sys.exit(4)
