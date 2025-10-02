const express = require("express"); //import module Express đã cài bằng npm install express
const app = express(); //express() là 1 hàm trả về một đối tượng ứng dụng Express
//app chính là "server";cấu hình (route, middleware, port…).
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});
