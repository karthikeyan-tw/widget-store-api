const assert = require("assert");
const http = require("http");
const app = require("../src/index");

const server = app.listen(0, () => {
  const port = server.address().port;

  http.get(`http://127.0.0.1:${port}/health`, (res) => {
    let body = "";
    res.on("data", (chunk) => (body += chunk));
    res.on("end", () => {
      assert.strictEqual(res.statusCode, 200);
      assert.strictEqual(JSON.parse(body).status, "ok");
      console.log("smoke test passed");
      server.close();
    });
  });
});
