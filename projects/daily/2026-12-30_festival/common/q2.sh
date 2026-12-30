cd /home/claude/n3; touch q2.txt; i=1; w=0
while [ $w -lt 240 ]; do n=$(sed -n "${i}p" q2.txt); if [ "$n" = END ]; then break; fi; if [ -n "$n" ]; then bash common/film2.sh $n > $n/r.log 2>&1; i=$((i+1)); w=0; else sleep 5; w=$((w+1)); fi; done; echo QDONE >> done2.txt
