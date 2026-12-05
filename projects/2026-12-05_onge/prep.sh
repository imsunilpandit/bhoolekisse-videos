# name clip start dur
ex(){ mkdir -p fr/$1; ffmpeg -y -v error -ss $3 -t $4 -i clips/$2.mp4 -vf "fps=30,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5" -q:v 3 fr/$1/%04d.jpg; echo $1 $(ls fr/$1 | wc -l); }
ex hook c1 0.3 6.4
ex isle c5 1.5 4.0
ex safe c2 0.0 3.4
ex fire c3 0.4 3.6
ex birds c4 0.0 3.0
ex wave c4 3.35 4.4
ex fire2 c3 3.9 2.6
ex safe2 c2 3.6 2.8
ex end c5 3.9 4.0
