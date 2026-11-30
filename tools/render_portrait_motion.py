#!/usr/bin/env python3
"""Generate review-only portrait loops with an installed official LivePortrait.
No changes to life/assets; all outputs are isolated under a chosen directory.
Run from the repository root. Requires Python 3.10, Pillow and ffmpeg.
"""
import argparse, hashlib, json, os, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageChops, ImageStat

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "tools/portrait-motion-manifest.json"

def run(args, cwd=None):
    subprocess.run([str(a) for a in args], cwd=cwd, check=True)

def digest(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def export_loop(video, dest, size, tmp):
    frames_dir = tmp / ("frames-" + str(size))
    frames_dir.mkdir()
    run(["ffmpeg", "-v", "error", "-i", video, "-an", "-vf",
         f"fps=12,scale={size}:{size}:force_original_aspect_ratio=decrease:flags=lanczos",
         frames_dir / "%05d.png"])
    files = sorted(frames_dir.glob("*.png"))
    if len(files) < 10:
        raise RuntimeError("Too few rendered frames")
    frames = []
    for f in files:
        with Image.open(f) as image:
            frames.append(image.convert("RGB"))
    # Return to the opening pose without a hard cut. Hold the resting pose.
    loop = frames + frames[-2:0:-1]
    durations = [83] * len(loop)
    durations[0] = 650
    dest.parent.mkdir(parents=True, exist_ok=True)
    loop[0].save(dest, save_all=True, append_images=loop[1:],
                 duration=durations, loop=0, optimize=True, disposal=1)
    with Image.open(dest) as gif:
        if gif.info.get("loop") != 0 or gif.n_frames < 10:
            raise RuntimeError("Invalid looping GIF")
        first = gif.convert("RGB")
        max_diff = 0.0
        changes = set()
        for i in range(gif.n_frames):
            gif.seek(i)
            frame = gif.convert("RGB")
            changes.add(hashlib.sha256(frame.tobytes()).digest())
            max_diff = max(max_diff, sum(ImageStat.Stat(ImageChops.difference(first,frame)).mean)/3)
        if len(changes) < 8 or max_diff < 0.25:
            raise RuntimeError("No meaningful motion")
        if max_diff > 35:
            raise RuntimeError("Large image change; manual investigation needed")
        info = {"frames": gif.n_frames, "size": list(gif.size), "distinct_frames": len(changes),
                "max_mean_pixel_difference": round(max_diff,3), "bytes": dest.stat().st_size}
    if info["bytes"] > 8_000_000:
        raise RuntimeError("GIF exceeds review size budget")
    return info

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--liveportrait", required=True, type=Path)
    p.add_argument("--driving", required=True, type=Path,
                   help="Neutral, non-speaking head motion with a blink; 2-3s is ideal.")
    p.add_argument("--output", required=True, type=Path)
    p.add_argument("--cpu", action="store_true")
    p.add_argument("--pilot", action="store_true")
    p.add_argument("--shards", type=int, default=1)
    p.add_argument("--shard", type=int, default=0)
    p.add_argument("--limit", type=int)
    a=p.parse_args()
    lp=a.liveportrait.resolve()
    driver=a.driving.resolve()
    output=a.output.resolve()
    if output == ROOT or ROOT/"life" in output.parents or output==ROOT/"life":
        p.error("Choose a review directory outside life/ to protect production")
    if not 0<=a.shard<a.shards:
        p.error("Invalid shard")
    if not driver.is_file() or not (lp/"inference.py").is_file():
        p.error("Model installation or driving clip not found")
    entries=json.loads(MANIFEST.read_text(encoding="utf-8"))["portraits"]
    if a.pilot:
        entries=[e for e in entries if Path(e["source"]).stem in ("portrait-robin-cover","portrait-camille08-v2")]
    entries=entries[a.shard::a.shards]
    if a.limit is not None:
        entries=entries[:a.limit]
    output.mkdir(parents=True,exist_ok=True)
    report_path=output/"report.json"
    results=[]
    for e in entries:
        source=ROOT/e["source"]
        item={"source":e["source"],"source_sha256":digest(source),"status":"failed","files":[]}
        try:
            with tempfile.TemporaryDirectory(prefix="life-motion-") as td:
                tmp=Path(td)
                # A JPEG copy makes WebP inputs compatible with all upstream versions.
                src=tmp/"source.jpg"
                with Image.open(source) as im:
                    im.convert("RGB").save(src,quality=97)
                work=tmp/"render"
                cmd=[sys.executable,lp/"inference.py","-s",src,"-d",driver,"-o",work,
                     "--source_max_dim","640","--driving_multiplier","0.75"]
                if a.cpu:
                    cmd+=["--flag_force_cpu","--no_flag_use_half_precision"]
                run(cmd,cwd=lp)
                videos=[v for v in work.glob("*.mp4") if "_concat" not in v.stem]
                if len(videos)!=1:
                    raise RuntimeError("Expected exactly one full portrait result")
                for name,size in [(e["target"],560),(e.get("card"),224)]:
                    if not name: continue
                    dest=output/name
                    item["files"].append({"path":name,**export_loop(videos[0],dest,size,tmp)})
                item["status"]="rendered_needs_visual_review"
        except Exception as ex:
            item["error"]=str(ex)
            for name in (e["target"],e.get("card")):
                if name: (output/name).unlink(missing_ok=True)
            item["files"]=[]
        results.append(item)
        report_path.write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding="utf-8")
        print(item["status"],e["source"],flush=True)
    print(f"{sum(r['status']!='failed' for r in results)}/{len(results)} rendered; visual review required")
    return int(not results or any(r["status"]=="failed" for r in results))

if __name__=="__main__":
    raise SystemExit(main())
