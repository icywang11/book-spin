# Icy's 书盘

给 Icy 的书架做的一只网页转盘。一百多本书挤在一格上会看不清，所以转盘先抽**作者**；点开作者，再进到代表作和一句名言。

首页标明 **Icy's 书盘**。现在大约 26 位作者、120 本书，覆盖文学、哲学、政治、经济、天文、物理、历史、人文、地理、漫画。作者包括刘亮程、黑塞、尼采、李明博等。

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

书单在 [`src/authors.js`](src/authors.js)。按作者增加 `books` 即可。
