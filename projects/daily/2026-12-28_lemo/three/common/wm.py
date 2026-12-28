from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':500,'height':140});g.goto('file:///home/claude/n3/common/wm.html');g.wait_for_timeout(600);g.screenshot(path='/home/claude/n3/common/wm.png',omit_background=True);b.close()
