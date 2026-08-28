# Icy's 书盘

给 Icy 的书架做的网页转盘。美拉德色、偏日式的手帐风格。

转盘抽出作者后，旁边会直接写下一句名言。点作者的名字，进入一本可翻页的深棕书，看代表作。角落里有布丁小狗在跳。

现在大约 26 位作者、120 本书。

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

书单在 [`src/authors.js`](src/authors.js)。
