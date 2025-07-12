const mongoose = require("mongoose");

function createConnection() {
  return new Promise((resolve, reject) => {
    const MONGO_URL = process.env.MONGO_URL;
    const DATABASE = process.env.DATABASE;
    const user = process.env.MONGO_INITDB_ROOT_USERNAME;
    const pass = process.env.MONGO_INITDB_ROOT_PASSWORD;
    // const connectionString = `${MONGO_URL}/${DATABASE}`;

    console.log("mongo", MONGO_URL);
    console.log(`credentials : ${user}:${pass}`);
    mongoose
      .connect(MONGO_URL, {
        user,
        pass,
        useNewUrlParser: true,
        useUnifiedTopology: true,
      })
      .then(() => {
        console.log("mongodb connected");
        resolve(true);
      })
      .catch((err) => {
        console.log("fail to connect:", err);
        reject(false);
      });
  });
}
// )}
module.exports = { createConnection };
