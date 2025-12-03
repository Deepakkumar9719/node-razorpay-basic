const express = require("express");
const app = express();
require('dotenv').config();
const bodyParser = require("body-parser");

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.set("view engine", "ejs");

const webRoutes = require("./routes/web");
app.use("/", webRoutes);

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
