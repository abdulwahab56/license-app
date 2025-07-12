const express = require("express");
const bcrypt = require('bcrypt');
const app = express();
const path = require("path");
const { routes } = require("./route/routes");
const cors = require("cors");
const port = 5000;

const stylePath = path.join(__dirname, "../public/css");
app.use("/styles", express.static(stylePath));
app.use("/js", express.static(path.join(__dirname, "../public/js")));
app.use("/images", express.static(path.join(__dirname, "../public/images")));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(
  cors({
    origin: "*", // This allows all origins
    methods: "GET,POST,PUT,DELETE", // Specify allowed methods
    allowedHeaders: "Content-Type,Authorization", // Specify allowed headers
  })
);

app.use(express.static(path.join(__dirname, "../public/")));

routes(app);

// Route to handle form submission

app.listen(port, () => {
  console.log("server is running on port:", port);
});
