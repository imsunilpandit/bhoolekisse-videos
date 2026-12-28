cd /home/claude/n3; V=/home/claude/bhoolekisse-videos/videos
one(){ b=$(basename $1); [ -f raw/$b.ok ] && return; cp $1 raw/$b; bash common/wm.sh raw/$b wm/$b $2 && mv wm/$b $1 && touch raw/$b.ok && echo "$b $(date +%H:%M)" >> wm.log; }
for n in kotil plane metro statue atal mumbai rajgir frog gharial cat ekamb omkar; do for v in YT IG; do one final/2026-12-29_${n}_LEMO_$v.mp4 $n; done; done
for n in jakhu tungnath uchchi; do while pgrep -f common/queue.sh >/dev/null; do sleep 5; done; for v in YT IG; do one final/2026-12-29_${n}_LEMO_$v.mp4 $n; done; done
mkdir -p old; for f in $V/2026-12-29_{kailash,tirupati,kamrunag}_LEMO_{YT,IG}.mp4 $V/2026-12-28_*_LEMO_SHORT_{YT,IG}.mp4; do case $f in *02_manikaran*|*03_gue*IG*) continue;; esac; [ -f old/$(basename $f) ] || cp $f old/; one old/$(basename $f) x; done
echo ALLDONE >> wm.log
