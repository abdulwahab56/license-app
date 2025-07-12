const ensureAunthenticated = require("../service/auth");
const licenseService = require("../service/license-service");

// /get return all licenses

const licenseRoutes = (app) => {
  app.post("/api/license", async (req, res) => {
    try {
      const licenseData = await licenseService.saveLicense(req.body);
      return res
        .status(200)
        .json({ message: "Data saved successfully", data: licenseData });
    } catch (error) {
      return res.status(500).json({ message: "Error saving data", error });
    }
  });

  app.get("/api/license", ensureAunthenticated, async (req, res) => {
    try {
      const licenseList = await licenseService.getList();
      return res.status(200).json({ data: licenseList });
    } catch (error) {
      res.status(500).json({ message: "Error getting list", error });
    }
  });

  app.put("/api/license/:id", ensureAunthenticated, async (req, res) => {
    try {
      const licenseRequest = req.body;
      const { id } = req.params;
      const licenseList = await licenseService.updateLicense(
        id,
        licenseRequest
      );
      return res.status(200).json({ data: licenseList });
    } catch (error) {
      res.status(500).json({ message: "Error getting list", error });
    }
  });

  app.delete("/api/license/:id", ensureAunthenticated, async (req, res) => {
    try {
      // const { licenseRequest } = req.body;
      const { id } = req.params;
      const deletedLicense = await licenseService.deleteLicense(id);
      return res.status(200).json({ data: deletedLicense });
    } catch (error) {
      res.status(500).json({ message: "Error getting list", error });
    }
  });
};

module.exports = { licenseRoutes };
