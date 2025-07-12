const { createConnection } = require("./mongo-connection");
const {
  getUserCollection,
  getUserModel,
} = require("../mongo/collection/user-collection");
const bcrypt = require("bcrypt");

const login = async (userRequest) => {
  try {
    const { username, password } = userRequest;
    const connect = await createConnection();
    if (!connect) {
      return false;
    }
    const collection = getUserCollection(userRequest);
    const user = await collection.findOne({ username });
    if (!user) {
      return {
        message: "Invalid username and password",
        success: false,
      };
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return {
        message: "Invalid username and password",
        success: false,
      };
    } else {
      return {
        success: true,
        user,
      };
    }
  } catch (error) {
    console.log("Error while connecting", error);
    return {
      message: "Invalid username and password",
      success: false,
    };
  }
};

const save = async ({ username, password, email }) => {
  try {
    const connect = await createConnection();
    const collection = getUserModel({ username, password, email });
    if (connect) {
      const signupResult = await collection.save({ username, password, email });
      return signupResult;
    }
  } catch (error) {
    console.log("Error while saving user", error);
    throw error;
  }
};

module.exports = { login, save };
