const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
});
userSchema.pre("save", async function (next) {
  // this line
  const user = this;
  console.log(user.isModified("password"));
  if (!user.isModified("password")) return next();
  console.log("just before saving...");
  // user.password = await bcrypt.hash(user.password, 8);
  try {
    // Generate salt and hash password
    const saltRounds = 10;
    user.password = await bcrypt.hash(user.password, saltRounds);
    next();
  } catch (error) {
    next(error);
  }
});
function getUserCollection() {
  const userCollection = mongoose.model("user", userSchema);

  return userCollection;
}

function getUserModel({ username, password, email }) {
  const userModel = getUserCollection();
  return new userModel({ username, password, email });
}
module.exports = { getUserCollection, getUserModel };
