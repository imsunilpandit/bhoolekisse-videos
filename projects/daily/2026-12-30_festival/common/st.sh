# st.sh name times cols scale -> s_<name>.jpg
cd /home/claude/n3; python3 common/mk.py $1; python3 common/shot.py still $1/index.html s_$1.jpg $2 ${3:-5} ${4:-.34} 2>&1 | grep -E "PAGEERR|LOG|Error" | grep -v 404
