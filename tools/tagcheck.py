"""Count tags the way YouTube's 500-character tag box does (quotes around multi-word tags + commas).
Usage: python3 tools/tagcheck.py "tag one, tag two, ..."   -> prints count and length; exits 1 if over 500."""
import sys
def yt_len(tags): return sum(len(t) + (2 if ' ' in t else 0) for t in tags) + len(tags) - 1
tags = [t.strip() for t in sys.argv[1].split(',') if t.strip()]
n = yt_len(tags); print(f"{len(tags)} tags, {n}/500"); sys.exit(1 if n > 500 else 0)
