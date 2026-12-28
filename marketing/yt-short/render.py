"""Render short.html to a 1080x1920 MP4, one frame at a time.

    python render.py                 # full video -> lawrora-short.mp4
    python render.py --stills 3 12   # PNG stills at those seconds, for checking layout
"""
import argparse
import subprocess
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
FPS = 30
DURATION = 45.0


def open_page(p):
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=1)
    page.goto((HERE / "short.html").as_uri())
    page.evaluate("window.fontsReady")
    page.wait_for_timeout(300)
    return browser, page


def stills(times):
    with sync_playwright() as p:
        browser, page = open_page(p)
        for t in times:
            page.evaluate(f"render({t})")
            out = HERE / "stills" / f"t{t:05.1f}.png"
            out.parent.mkdir(exist_ok=True)
            page.screenshot(path=str(out))
            print(out)
        browser.close()


def video(silent_path):
    frames = int(DURATION * FPS)
    ff = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-",
         "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p", str(silent_path)],
        stdin=subprocess.PIPE,
    )
    with sync_playwright() as p:
        browser, page = open_page(p)
        for i in range(frames):
            page.evaluate(f"render({i / FPS})")
            ff.stdin.write(page.screenshot(type="png"))
            if i % 150 == 0:
                print(f"frame {i}/{frames}", flush=True)
        browser.close()
    ff.stdin.close()
    ff.wait()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--stills", nargs="*", type=float)
    args = ap.parse_args()
    if args.stills:
        stills(args.stills)
    else:
        silent = HERE / "video-silent.mp4"
        video(silent)
        audio = HERE / "soundtrack.wav"
        subprocess.run(["python", str(HERE / "soundtrack.py"), str(audio)], check=True)
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", str(silent), "-i", str(audio),
             "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart",
             str(HERE / "lawrora-short.mp4")],
            check=True,
        )
        silent.unlink()
        audio.unlink()
        print(HERE / "lawrora-short.mp4")
