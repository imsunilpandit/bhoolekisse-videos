# sequential render queue: slugs in q.txt (one per line). renders yt then ig, logs to <slug>/<plat>/make.log, marks done.txt
cd /home/claude/v; touch q.txt done.txt
while true; do
  n=$(grep -vxF -f done.txt q.txt | head -1)
  if [ -z "$n" ]; then sleep 15; continue; fi
  [ "$n" = "STOP" ] && break
  for p in yt ig; do bash /home/claude/bhoolekisse-videos/template3d/dio/make.sh $n $p > $n/$p/make.log 2>&1; done
  echo $n >> done.txt
done
