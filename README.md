# 天意炼金釜

万物皆可合成，结果全凭天意。一款基于 AI 的随机合成小游戏。

## 玩法

1. 从素材库选择物品，或直接在槽位输入自定义素材
2. 投入 2～3 个槽位后点击「天意合成」
3. AI 随机生成合成产物并配图，稀有度分为：普通 / 趣味 / 幻想 / 抽象
4. 幻想、抽象级产物自动收入稀有图鉴

## 本地运行

1. 克隆仓库

```bash
git clone https://github.com/llxppi/tianyi-alchemy.git
cd tianyi-alchemy
```

2. 创建 `.env` 文件

```
TIANYI_API_KEY=你的合成API密钥
IMAGE_API_KEY=你的图片API密钥
```

3. 启动服务

```bash
node server.js
```

4. 打开浏览器访问 `http://localhost:3000`

## 部署到 Render

1. 将仓库推送到 GitHub
2. 在 [Render](https://render.com) 创建 Web Service，连接仓库
3. Start Command: `node server.js`
4. 在 Environment 选项卡添加环境变量：
   - `TIANYI_API_KEY`
   - `IMAGE_API_KEY`

## 技术栈

- 前端：HTML + Tailwind CSS + 原生 JS
- 后端：Node.js（无框架）
- AI：合成使用 `gpt-oss-120b`，配图使用 `gpt-image-2`
