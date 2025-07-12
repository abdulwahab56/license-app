const { userRoutes } = require("./user-routes");
const { licenseRoutes } = require("./license-routes");
const routes = (app) => {
  app.get("/license", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
  });

  userRoutes(app);
  licenseRoutes(app);
};
module.exports = { routes };
