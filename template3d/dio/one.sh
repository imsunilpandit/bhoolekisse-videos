n=$1; cd /home/claude/v
bash mybld.sh $n >/dev/null 2>&1; bash prender.sh $n > $n/prender.log 2>&1
rm -f $n/music.wav $n/sfx.wav; bash fin2.sh $n >/dev/null 2>&1; python3 autoq.py $n > $n/autoq.log 2>&1; bash fin2.sh $n >/dev/null 2>&1; bash ig.sh $n > $n/ig.log 2>&1
echo $n >> done2.txt
