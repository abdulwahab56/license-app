const mongoose = require("mongoose");

const licenseSchema = new mongoose.Schema({
  company: String,
  expiry: Date,
  agents: Number,
  crm: String,
  licenseKey: String,
  product: String,
  build: String,
  awsId: String,
});

function getLicenseCollection() {
  const collection = mongoose.model("license", licenseSchema);

  return collection;
}

module.exports = { getLicenseCollection };
