# YouTube Shorts search with each channel's own median, no credits (25 Dec 2026). Replaces ytm.py for Shorts: yt-dlp's
# search no longer returns the Shorts shelf, so this reads the results page itself.
# Runs in the Higgsfield sandbox (YouTube is blocked from the Claude Code container), as a background job:
#   python3 ytshorts.py "beet hummus" "caesar tacos" > out.txt
# Prints: views / the median of the channel's last 30 Shorts, the query, views, the median, the title, the video id.
# Limits: upload dates are not available (the watch page asks for a sign-in); the "this year" filter returns nothing for
# common terms, so it is not used; a query also returns neighbours, so read the title before counting a row.
import re, json, statistics as st, sys, urllib.request as r, urllib.parse as u
H = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131 Safari/537.36',
     'Accept-Language': 'en-US,en;q=0.9', 'Cookie': 'SOCS=CAI'}
W = {'thousand': 1e3, 'million': 1e6, 'billion': 1e9, 'k': 1e3, 'm': 1e6, 'b': 1e9, '': 1}
def get(x):
    try: return r.urlopen(r.Request(x, headers=H), timeout=40).read().decode('utf8', 'ignore')
    except Exception: return ''
def data(h):
    m = re.search(r'var ytInitialData = (\{.*?\});</script>', h, re.S)
    return json.loads(m.group(1)) if m else {}
def num(s):
    m = re.search(r'([\d.,]+)\s*(thousand|million|billion|[KMB])?\s*views?', s or '', re.I)
    return float(m.group(1).replace(',', '')) * W[(m.group(2) or '').lower()] if m else None
def shorts(d, out):
    if isinstance(d, dict):
        if 'shortsLockupViewModel' in d:
            v = d['shortsLockupViewModel']; j = json.dumps(v, ensure_ascii=False)
            vid = re.search(r'"videoId": ?"([\w-]{11})"', j)
            t = ((v.get('overlayMetadata') or {}).get('primaryText') or {}).get('content')
            out.append((vid and vid.group(1), t, num(v.get('accessibilityText') or '') or num(j)))
        for x in d.values(): shorts(x, out)
    elif isinstance(d, list):
        for x in d: shorts(x, out)
    return out
def search(q): return shorts(data(get('https://www.youtube.com/results?search_query=' + u.quote_plus(q) + '&sp=EgIQCQ%3D%3D')), [])
def median(v):
    m = re.search(r'"channelId":"(UC[\w-]+)"', get('https://www.youtube.com/watch?v=' + v))
    if not m: return None, 0
    s = [x[2] for x in shorts(data(get(f'https://www.youtube.com/channel/{m.group(1)}/shorts')), []) if x[2]][:30]
    return (st.median(s) if s else None), len(s)
if __name__ == '__main__':
    rows = []; seen = set()
    for q in sys.argv[1:]:
        for v, t, n in sorted([x for x in search(q) if x[0] and x[2]], key=lambda x: -x[2])[:4]:
            if v in seen: continue
            seen.add(v); m, k = median(v); rows.append((n / m if m else 0, q, n, m, k, t, v))
    for x, q, n, m, k, t, v in sorted(rows, key=lambda x: -x[0]):
        print(f"{x:.1f}x | {q} | {n:.0f} | median {m} of {k} | {(t or '')[:80]} | youtube.com/shorts/{v}", flush=True)
