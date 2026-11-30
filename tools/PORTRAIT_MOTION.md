# V3.3.1 人物自然动作制作 / 续工

- 基线：V3.3 正式版 79a0149；保留上次两份不合格局部变形样片，不作为正式资源。
- 清单含 113 张原人物图（含 90 张分龄图、现有及历史封面和 Robin 18 岁档案照），另有 16 张选角缩图派生目标。原始图片与正式 GIF 不变。
- 使用上游 [LivePortrait](https://github.com/KlingAIResearch/LivePortrait)（验证参数的代码版本 9b294b3d0536135442ea73cb01e6cb3ca7029dd3）。它是模型驱动的人像动画，而非整图推拉。此批处理只生成审核目录中的文件，不直接覆盖 life/assets。
- 先准备 2–3 秒正脸、闭嘴自然眨眼并轻轻转头的驱动视频（固定机位，方形裁剪）。不同角色可换不同驱动素材；不要让所有人机械同步。LivePortrait 主要驱动表情与头部，发丝和呼吸不保证；如果需要独立发丝/身体动作，使用身份保持的图生视频另行制作。务必逐角色人工检查。

## 运行
在已经按上游说明安装 LivePortrait 并下载权重的环境（Python 3.10、ffmpeg、Pillow）中，从本仓库根目录执行：

    python tools/render_portrait_motion.py --liveportrait /path/to/LivePortrait --driving /path/to/neutral-blink.mp4 --output /path/to/review --pilot

GPU 模式默认；仅 CPU 加 --cpu（上游标记为实验功能）。先检查 Robin 与 Camille。通过人工视觉检查后，去掉 --pilot 批量生成全部；可用 --shards N --shard I 进行独立分批（每批使用不同输出目录）。

## 上线门槛
生成器检查循环、帧数、不同画面数及变化幅度，并生成 report.json，但不能判断脸部身份、眼睑质量及背景稳定。逐张确认动作真实、肤色脸型无变形、背景固定、没有说话或夸张表情、循环自然、文件大小合理后，才将审核目录的同名 GIF 放到 life/assets。保留原 JPG/WebP 及暂停/减少动态逻辑。提交前运行现有 tests/life-media.test.cjs 和 tests/life-cast16.test.cjs，再检查线上 GitHub Pages。商业使用前核对模型权重及相关依赖许可。

当前状态：仅有清单和批量脚本；尚未完成模型实际推理、质量验收或线上替换。当前会话无法下载权重/运行模型，也无法把 GitHub 原图直接交给图像生成工具。
