const express = require("express");
const app = express();
const port = 3000;

const userRoutes = require("./Routes/userRoutes");

app.use("/", userRoutes);

app.listen(port, () => {
  console.log(`Appkaagu wuxuu si fiican ugu kacayaa ${port}`);
});