# rend.sh proj splitframe : full film in 2 parallel parts, last part also as IG
cd /home/claude/n3; P=$1; K=$2; H=$((K/2)); mkdir -p $P/out
python3 common/shot.py video $P/index.html $P/out/a.mp4 0 $H > $P/out/a.log 2>&1 &
python3 common/shot.py video $P/index.html $P/out/b.mp4 $H $K > $P/out/b.log 2>&1 &
wait
python3 common/shot.py video $P/index.html $P/out/cy.mp4 $K 99999 > $P/out/cy.log 2>&1 &
python3 common/shot.py video "$P/index.html?v=ig" $P/out/ci.mp4 $K 99999 > $P/out/ci.log 2>&1 &
wait; for v in y i; do printf "file a.mp4\nfile b.mp4\nfile c$v.mp4\n" > $P/out/l$v.txt; ffmpeg -y -v error -f concat -safe 0 -i $P/out/l$v.txt -c copy $P/out/v$v.mp4; ffprobe -v error -count_packets -show_entries stream=nb_read_packets,width,height -of csv $P/out/v$v.mp4; done; echo RENDERED $P
