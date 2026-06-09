const express = require("express");
const cors = require("cors");
const app = express(); // the listen function here is the same as it is in server

const planetsRouter = require("./routes/planets/planets.router.js");

app.use(
  cors({
    origin: "http://localhost:3000",
  })
);
app.use(express.json());
app.use(planetsRouter);
module.exports = app;
