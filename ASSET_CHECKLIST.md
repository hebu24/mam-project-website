# MAM 项目主页素材准备清单

参考 [Robotic Visual Instruction](https://robotic-visual-instruction.github.io/) 的页面结构整理。状态说明：`[已有]` 可复用，`[待确认]` 需要项目组定稿，`[待制作]` 尚需导出或补充。

## 1. 首屏信息

- [见论文（/paper/...）] `[待确认]` 论文正式标题、简称 **MAM**、一句话简介。
- [略过不需要] `[待确认]` 会议名称与年份（如 CoRL 2026）及录用状态。
- [Yanbang Li（主页网上搜），Bu He（共一，不需要网页），Mengdi Xu（导师通讯作者，主页网上搜）] `[待确认]` 作者顺序、通讯作者标记、个人主页链接。
- [都是Tsinghua Uniersity] `[待确认]` 单位名称；如要展示 Logo，准备透明背景 SVG/PNG。
- [略过不需要] `[待制作]` MAM 标题字图或 Logo（透明背景，建议 SVG；非必需）。

## 2. 对外链接与下载文件

- [把链接位置留出来，之后我会填写] `[待确认]` 最终论文 PDF 与 arXiv 链接。
- [https://github.com/Masked-Action-Model/Masked-Action-Model.git] `[待确认]` GitHub 代码仓库链接。
- [https://huggingface.co/datasets/hebu2024/libero10_mam and https://huggingface.co/datasets/hebu2024/franka_mam ] `[待确认]` 数据集、模型权重或 Demo 下载链接；未公开时注明 “Coming soon”。
- [无，删除] `[待确认]` Supplementary PDF/视频链接。
- [你先根据先有信息写一个，之后可以改] `[待确认]` 最终 BibTeX。

## 3. 页面文字

- [你根据项目intrduction拟一段] `[待确认]` 英文 Abstract（当前 `paper/main.tex` 仍是模板摘要）。
- [根据paper里的内容写] `[待确认]` 3 条核心贡献：统一控制接口、可解释的 masked action、零样本时空组合控制。
- [直接用论文里的图文] `[待确认]` Teaser 与方法图的简短图注（各 1–3 句）。
- [task见video/original_libero original_maniskill 一共3+1（libero10）四个任务视频，请你自己加上一句话说明] `[待确认]` 每个演示的英文任务名、Mask Type 和一句话说明。
- [不需要，删除] `[待确认]` 联系方式、Acknowledgements（可选）。

## 4. 核心图片

- [x] `[已有]` Teaser/总览图：[`../figures/figure1.4.png`](../figures/figure1.4.png)。
- [x] `[已有]` 方法架构图：[`../figures/figure3.png`](../figures/figure3.png)。
- [你来做] `[待制作]` 将上述图片导出为网页版本：裁掉多余留白，统一字体与配色，建议宽度 1800–2400 px，并生成 WebP。
- [你来做] `[待制作]` 每段演示的封面图（JPG/WebP，16:9，画面含任务名和 Mask Type）。
- [这个先空着，之后会插入] `[待制作]` 代表性结果图/对比表（若主页需要展示实验结果；至少包含 Success Rate、Control Error 和 OOD Mix0）。

## 5. 演示视频

先用这个版本：[`../video/v1/videos/mam_three_tasks_demo_1.7.mp4`](../video/v1/videos/mam_three_tasks_demo_1.7.mp4)。
之后会替换

## 建议交付目录

```text
website/assets/
├── images/       # logo、teaser、method、result、video posters
├── videos/       # 按 task_masktype.mp4 命名的独立短片
├── paper/        # paper.pdf、supp.pdf
└── metadata/     # authors、links、abstract、captions、bibtex
```

