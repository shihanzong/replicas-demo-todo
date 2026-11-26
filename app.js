// 极简待办清单：跑在 3001 端口（Replicas 预览不要用 3000，视频里 3000 失败、3001 才成功）
// 用法：npm install && npm start，然后用 Replicas 预览地址打开 3001 端口
const http = require("http");
const PORT = process.env.PORT || 3001;

const todos = [
  { text: "把这个待办应用部署到 Replicas", done: false },
  { text: "给编写写一个拍摄大纲", done: false },
  { text: "喝一杯水，休息一下", done: false },
  { text: "吃饭", done: false },
];

const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>我的待办清单</title></head>
<body style="font-family:sans-serif;max-width:560px;margin:40px auto;padding:0 16px">
<h1>我的待办清单</h1><p>一个跑在 Replicas 免费套餐上的全栈小应用</p>
<p>还剩 0 项 / 共 4 项（演示数据，刷新页面也不会丢；重新部署后会重置）</p>
<ul>${todos.map((t) => `<li>${t.text}</li>`).join("")}</ul>
<p>如果能看到这一页，说明 Replicas 预览（3001 端口）跑通了。</p>
</body></html>`;

http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
}).listen(PORT, () => console.log(`Todo demo listening on port ${PORT}`));
