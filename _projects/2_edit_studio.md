---
layout: page
title: edit studio
title_zh: 剪辑工作台
description: a local video editor where you review and an AI agent does the cutting
description_zh: 和 AI 一起剪视频：我审稿、看片，AI 动手剪
img: assets/img/projects/edit-studio.jpg
released: 2026-12-23 # shown on the project card
importance: 1
category: work
---

<div class="lang-en" markdown="1">

A video editor I built for my own talking-head videos. It runs on my computer. I review the script and leave notes on the timeline; an AI agent does the cutting, subtitles and motion graphics. Any agent that can edit files and run commands will do.

</div>

<div class="lang-zh" markdown="1">

我给自己剪口播视频做的工具，在本地电脑上运行。我审稿、看片、提意见，剪辑、字幕和动效交给 AI 助手。用哪个都行，只要能读写文件、运行命令。

</div>

<img class="img-fluid rounded" src="{{ '/assets/img/projects/edit-studio.jpg' | relative_url }}" alt="">

<div class="lang-en" markdown="1">

## Install

Copy this to your AI agent and it will set everything up:

```text
Please install Edit Studio for me: https://github.com/winguo66/edit-studio

1. Download the repository to ~/Desktop/edit-studio and read AGENTS.md first.
2. Run zsh setup.sh. If Node.js, ffmpeg or Python is missing, tell me what you need to install and wait for my OK.
3. Run npm --prefix studio run dev and check that http://localhost:5173 opens. It is ready when you see the "新建项目" (new project) button.
4. Then ask me where my video is and follow the steps in AGENTS.md. Show me each step before you go on.
```

Code and full instructions: [github.com/winguo66/edit-studio](https://github.com/winguo66/edit-studio)

</div>

<div class="lang-zh" markdown="1">

## 安装

把下面这段话拷贝给你的 AI 助手，它会自己装好：

```text
请帮我安装「剪辑工作台」：https://github.com/winguo66/edit-studio

1. 把仓库下载到 ~/Desktop/edit-studio，先读里面的 AGENTS.md。
2. 运行 zsh setup.sh。缺 Node.js、ffmpeg 或 Python 时，先告诉我要装什么，我同意后再装。
3. 运行 npm --prefix studio run dev，确认 http://localhost:5173 能打开，看到「新建项目」就算装好。
4. 装好后，问我要剪的视频在哪里，再按 AGENTS.md 的步骤开始。每一步先给我看，我确认了再往下做。
```

代码和完整说明：[github.com/winguo66/edit-studio](https://github.com/winguo66/edit-studio)

</div>

{% include disclaimer.liquid %}
