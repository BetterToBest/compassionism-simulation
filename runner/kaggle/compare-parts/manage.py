"""manage.py RUNNER_COMMIT [--dry] [--max=N] [--collect DIR]: the equal-cost and parts study as private Kaggle notebooks, two at a time.

Kaggle holds the state: twelve slices (part x environment x horizon), each a notebook named cparts-<part>-<env>-<years>-<first seed>[-r<n>],
whose output holds one file per 50 seeds. Each call reads every slice, reports the pieces done, and starts the next unfinished slices while
fewer than two notebooks run (--max=1 leaves a slot to another study). A slice that ends with no new piece twice stops the study (exit 3). --collect downloads every output
and, on later calls, asks Kaggle nothing about a slice whose ten files are already in DIR (its output calls are rate-limited).
The Kaggle credential is added by the session's proxy (no key in this file)."""
import glob, json, os, re, sys, time, urllib.error, urllib.request

API, USER, LIMIT, MAX_RUNNING, TRIES = "https://www.kaggle.com/api/v1", "bettertobestresearch", "11.3", 2, 4
SLICES = [(p, e, y) for y in ("20", "40") for e in ("ref", "adv", "str") for p in ("C", "P")]
RUNNER, DRY = sys.argv[1], "--dry" in sys.argv
MAX_RUNNING = min([MAX_RUNNING] + [int(a[6:]) for a in sys.argv if a.startswith("--max=")])
COLLECT = sys.argv[sys.argv.index("--collect") + 1] if "--collect" in sys.argv else None
assert re.fullmatch(r"[0-9a-f]{40}", RUNNER)


def call(path, body=None):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body else None, headers={"Content-Type": "application/json"})
    for i in range(5):
        try:
            return json.loads(urllib.request.urlopen(req, timeout=60).read())
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503) and i < 4 and body is None:
                time.sleep(max(20 * (i + 1), int(e.headers.get("Retry-After") or 0) + 5))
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


def push(p, e, y, first, slug):
    text = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "notebook.py")).read()
    for k, v in dict(PART=p, ENV=e, YEARS=y, FIRST=str(first), RUNNER=RUNNER, LIMIT=LIMIT).items():
        text = text.replace(f"@{k}@", v)
    return call("/kernels/push", {"slug": f"{USER}/{slug}", "newTitle": slug, "text": text, "language": "python", "kernelType": "script", "isPrivate": True,
                                  "enableGpu": False, "enableTpu": False, "enableInternet": True, "datasetDataSources": [], "competitionDataSources": [],
                                  "kernelDataSources": [], "categoryIds": []})


running, todo, halt, done_all = 0, [], [], 0
for p, e, y in SLICES:
    if COLLECT and len({os.path.basename(f) for f in glob.glob(os.path.join(COLLECT, f"cparts-{p.lower()}-{e}-{y}-*", f"{p}-{e}-{y}-*.json.gz"))}) == 10:
        done_all += 10
        print(f"{p} {e} {y}: 10/10 pieces, collected")
        continue
    done, busy, first, empty = set(), False, 1, 0
    while True:   # follow the slice's notebooks in the order they were started: each begins at the first missing seed
        slug, st, r = "", None, 0
        for r in range(1, TRIES + 1):
            slug = f"cparts-{p.lower()}-{e}-{y}-{first}" + (f"-r{r}" if r > 1 else "")
            st = status(slug)
            if st is None:
                break
            if st in ("queued", "running"):
                busy = True
                break
            files = outputs(slug)
            got = {int(m.group(1)) for f in files if (m := re.search(rf"{p}-{e}-{y}-(\d+)\.json\.gz$", f["fileName"]))}
            if COLLECT:
                d = os.path.join(COLLECT, slug)
                os.makedirs(d, exist_ok=True)
                for f in files:
                    name = os.path.join(d, os.path.basename(f["fileName"]))
                    open(name + ".tmp", "wb").write(urllib.request.urlopen(f["url"], timeout=300).read())
                    os.replace(name + ".tmp", name)
            if got:
                done |= got
                break
            empty += 1
        left = [a for a in range(1, 501, 50) if a not in done]
        if busy or st is None or not left or empty >= 2 or left[0] == first:
            break
        first = left[0]
    done_all += len(done)
    running += busy
    print(f"{p} {e} {y}: {len(done)}/10 pieces" + (f", {slug} {st}" if busy else ""))
    if empty >= 2:
        halt.append(f"{p} {e} {y}: two notebooks from seed {first} saved nothing")
    elif len(done) < 10 and not busy:
        todo.append((p, e, y, first, slug))
print(f"pieces {done_all} of 120; notebooks running {running}")
if halt:
    print("HALT, nothing pushed:", "; ".join(halt))
    sys.exit(3)
if done_all == 120:
    print("ALL DONE")
for p, e, y, first, slug in todo[:max(0, MAX_RUNNING - running)]:
    print("would push" if DRY else "push", slug)
    if not DRY:
        r = push(p, e, y, first, slug)
        print("  ", {k: r.get(k) for k in ("ref", "url", "versionNumber", "error")})
        if r.get("error"):
            sys.exit(4)
