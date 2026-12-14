# sheet.sh slug -> /tmp/claude-0/<slug>.jpg montage of all yt big sheets + last ig sheet, plus qa summary
s=$1; cd /home/claude/v/$s
grep -hE "I:|Peak|music|spread|onset|STATIC|GLITCH|BLACK|BLANK|CLIPPED|silences" yt/qa.txt ig/qa.txt | sed 's/^ *//' | tr '\n' ' '; echo
in=$(for f in yt/qa3/big_*.jpg; do echo -n "-i $f "; done; echo -n "-i $(ls ig/qa3/big_*.jpg | tail -1)"); n=$(( $(ls yt/qa3/big_*.jpg | wc -l) + 1 ))
ffmpeg -y -v error $in -filter_complex "vstack=$n,scale=1000:-1" /tmp/claude-0/$s.jpg
