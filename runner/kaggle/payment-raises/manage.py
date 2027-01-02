"""manage.py RUNNER_COMMIT [--dry] [--hold] --keep DIR: the payment raises study as private Kaggle notebooks, praise-1, praise-2 and so on, one at a time.

Each notebook takes every piece still missing, in the plan's order, until its time limit; the next one takes the rest. Kaggle allows two notebooks at once in all,
and this study uses one."""
import json, os, re, sys, time, urllib.error, urllib.request

API, USER, LIMIT = "https://www.kaggle.com/api/v1", "bettertobestresearch", "11.3"
SLICES = [("adv", 20), ("str", 20), ("his", 21), ("ref", 20), ("adv", 40), ("str", 40), ("ref", 40)]
PIECES = [f"{e}-{y}-{a:03d}" for e, y in SLICES for a in range(1, 501, 50)]
RUNNER, DRY = sys.argv[1], "--dry" in sys.argv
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


def push(slug, todo):
    text = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "notebook.py")).read()
    for k, v in dict(PIECES=" ".join(todo), RUNNER=RUNNER, LIMIT=LIMIT).items():
        text = text.replace(f"@{k}@", v)
    return call("/kernels/push", {"slug": f"{USER}/{slug}", "newTitle": slug, "text": text, "language": "python", "kernelType": "script", "isPrivate": True,
                                  "enableGpu": False, "enableTpu": False, "enableInternet": True, "datasetDataSources": [], "competitionDataSources": [],
                                  "kernelDataSources": [], "categoryIds": []})


done, empty, n = set(), 0, 0
while True:   # the notebooks in the order they were started
    n += 1
    slug = f"praise-{n}"
    st = status(slug)
    if st is None:
        break
    if st in ("queued", "running"):
        sys.exit(print(f"{len(done)} of {len(PIECES)} pieces; {slug} {st}"))
    names = fetch(slug)
    if names is None:
        sys.exit(print(f"{slug} {st}; its output is not listed yet (refused by Kaggle, or --hold)"))
    got = {m.group(1) for f in names if (m := re.search(r"praise-([a-z]+-\d+-\d+)\.json\.gz$", f))}
    empty = 0 if got else empty + 1
    done |= got
    print(f"{slug} {st}: {len(got)} pieces")
todo = [p for p in PIECES if p not in done]
print(f"{len(done)} of {len(PIECES)} pieces")
if not todo:
    sys.exit(print("ALL DONE"))
if empty >= 2:
    sys.exit("HALT, nothing pushed: the last two notebooks saved nothing")
print("would push" if DRY else "push", slug, "from", todo[0])
if not DRY:
    r = push(slug, todo)
    print("  ", {k: r.get(k) for k in ("ref", "url", "versionNumber", "error")})
    if r.get("error"):
        sys.exit(4)
