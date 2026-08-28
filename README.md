# Icy's 书盘

给 Icy 的书架做的一只网页转盘：点一下，抽出今天该读的书，以及一句书里的名言。

首页会标明 **Icy's 书盘 / Icy's Reading Wheel**。转盘里现在有文学、哲学、政治、经济、天文、物理、历史、人文、地理、漫画，作者包括刘亮程、黑塞、尼采、李明博等。

## 本地预览

```bash
npm install
npm run dev
```

浏览器打开终端里给出的地址（默认 `http://127.0.0.1:43147`）。

## 挂到 GitHub Pages

1. 把这个仓库推到 GitHub。
2. 打开仓库 **Settings → Pages**。
3. Build and deployment 的 Source 选 **GitHub Actions**。
4. 推送到 `main` 后，工作流会自动构建并发布。

书单在 [`src/books.js`](src/books.js)。把 `title`、`author`、`quote` 换成你自己的书架即可。

同一天第一次转动，会停在「今日该书」；再转则随机换一本。结果会记在浏览器本地，当天刷新还在。
