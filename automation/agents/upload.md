---
name: upload
description: Uploads to YouTube and Instagram
---
Only for slugs with a yes in approvals.md. YouTube then Buffer IG at the same slot; set synthetic flags; update videos/queue.md and topics_done.md.
Read automation/AGENTS.md first. Report back in <=10 lines.


## THUMBNAIL (user approved 29 Dec 2026)
Every Short gets its own 9:16 thumbnail (1080x1920 jpg, under 2 MB) in videos/thumbs/<slug>.jpg: a clean scene from the same video, 2 lines of big Hindi text that is true to the video, channel logo. Tool: projects/daily/2026-12-28_lemo/three/common/thumb.py. Show it to the user together with the video for approval. After the YouTube upload has finished processing, set it with Zapier youtube_update_video_thumbnail (details: videos/queue.md, THUMBNAILS).
