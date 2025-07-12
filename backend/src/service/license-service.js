const { createConnection } = require("./mongo-connection");
const {
  getLicenseCollection,
} = require("../mongo/collection/license-collection");
const dotenv = require("dotenv");

dotenv.config();

let url = process.env.APP_BASE_URL;

const getList = async () => {
  try {
    const connect = await createConnection();
    if (!connect) {
      console.log("No Database connection");
      return [];
    }
    const collection = getLicenseCollection();
    const licenses = await collection.find({});
    if (!licenses) {
      return [];
    }
    return licenses;
  } catch (err) {
    return [];
  }
};

const saveLicense = async (licenseRequest) => {
  try {
    const connect = await createConnection();
    if (!connect) {
      console.log("No Database connection");
      return {};
    }
    const licenseKey = await getKey(licenseRequest);
    licenseRequest.licenseKey = licenseKey;
    const collection = getLicenseCollection();
    console.log("License Request before insertMany:", licenseRequest);
    const license = await collection.insertMany([licenseRequest]);
    return license;
  } catch (error) {
    console.log("Error while saving user", error);
    throw error;
  }
};
const updateLicense = async (id, licenseRequest) => {
  try {
    const connect = await createConnection();
    if (!connect) {
      console.log("No Database connectiion");
      return {};
    }
    const licenseKey = await getKey(licenseRequest);
    licenseRequest.licenseKey = licenseKey;
    const collection = getLicenseCollection();
    const license = await collection.updateOne({ _id: id }, licenseRequest);
    return license;
  } catch (error) {
    console.log("Error while update user", error);
    throw error;
  }
};

const getKey = async (licenseRequest) => {
  const fetch = (await import("node-fetch")).default;
  try {
    const { company, agents, expiry, crm } = licenseRequest;
    const key = `${company}:${agents}:${crm}:False:${expiry}`;
    const requestBody = { key: key };
    const licenseUrl = `${url}/license/encrypt`;

    console.log("Sending request to:", licenseUrl);
    console.log("Request body:", requestBody);

    let fetchOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    };

    // Add HTTPS agent only if URL starts with https
    if (licenseUrl.startsWith("https://")) {
      const https = require("https");
      fetchOptions.agent = new https.Agent({ rejectUnauthorized: false });
    }

    const response = await fetch(licenseUrl, fetchOptions);

    console.log("Response status:", response.status);
    console.log("Response statusText:", response.statusText);

    if (!response.ok) {
      const errorText = await response.text();
      console.log("Error body:", errorText);
      throw new Error(`Failed to generate license key: ${response.statusText}`);
    }

    const Datakey = await response.text();
    console.log("Response data:", Datakey);
    return Datakey;
  } catch (error) {
    console.log("Error while generating license key", error);
    throw error;
  }
};

// const getKey = async (licenseRequest) => {
//   const fetch = (await import("node-fetch")).default;
//   try {
//     const { company, agents, expiry, crm } = licenseRequest;
//     const key = `${company}:${agents}:${crm}:False:${expiry}`;
//     const requestBody = { key: key };
//     const licenseUrl = `${url}/license/encrypt`;

//     console.log("Sending request to:", licenseUrl);
//     console.log("Request body:", requestBody);
//     const https = require("https");
//     const agent = new https.Agent({ rejectUnauthorized: false });

//     const response = await fetch(licenseUrl, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(requestBody),
//       agent,
//     });

//     // Log the response status
//     console.log("Response status:", response.status);
//     console.log("Response statusText:", response.statusText);

//     if (!response.ok) {
//       const errorText = await response.text(); // log the body text in case of error
//       console.log("Error body:", errorText);
//       throw new Error(`Failed to generate license key: ${response.statusText}`);
//     }

//     const Datakey = await response.text();
//     console.log("Response data:", Datakey);
//     return Datakey;
//   } catch (error) {
//     console.log("Error while generating license key", error);
//     throw error;
//   }
// };

const deleteLicense = async (id) => {
  try {
    const connect = await createConnection();
    if (!connect) {
      console.log("No Database connectiion");
      return {};
    }
    const collection = getLicenseCollection();
    const deletedLicense = await collection.findByIdAndDelete({ _id: id });
    return deletedLicense;
  } catch (error) {
    console.log("Error while saving user", error);
    throw error;
  }
};

module.exports = { getList, saveLicense, updateLicense, deleteLicense };
