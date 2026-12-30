cd /home/claude/bhoolekisse-videos; T=projects/daily/2026-12-28_lemo/three; for n in "$@"; do mkdir -p $T/$n; cp /home/claude/n3/$n/{index.html,tl.js,snd.json} $T/$n/; cp /home/claude/n3/meta/$n.json $T/$n/meta.json; cp /home/claude/n3/final/2026-12-29_${n}_LEMO_*.mp4 videos/; done; cp /home/claude/n3/common/*.{js,py,sh,html,txt} $T/common/; git add -A $T videos/2026-12-29_*; git commit -q -m "Lemo films awaiting approval: $*

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; git pull -q --rebase; git push -q origin main; git status -sb | head -1
