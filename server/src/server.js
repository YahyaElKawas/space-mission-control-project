const http = require("http");
const PORT = process.env.PORT || 8000;

const app = require("./app.js"); // You can make this way as a contribution in github
const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Listening on PORT ${PORT}`);
});
console.log(PORT);
