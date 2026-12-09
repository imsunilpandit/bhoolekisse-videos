# sequential render queue: reads names from q.txt, renders+finishes each once
touch q.txt done.txt
while true; do
  n=$(grep -vxF -f done.txt q.txt | head -1)
  if [ -z "$n" ]; then sleep 20; continue; fi
  if [ "$n" = "STOP" ]; then break; fi
  pgrep -f "prender.sh km" >/dev/null && { sleep 20; continue; }
  bash prender.sh $n > $n/prender.log 2>&1
  rm -f $n/music.wav $n/sfx.wav; bash fin2.sh $n >/dev/null 2>&1; python3 autoq.py $n > $n/autoq.log 2>&1; bash fin2.sh $n >/dev/null 2>&1; bash ig.sh $n > $n/ig.log 2>&1
  echo $n >> done.txt
done
