const userService = require("../service/user-service");
const jwt = require("jsonwebtoken");

const userRoutes = (app) => {
  app.post("/api/signup", async (req, res) => {
    try {
      const data = {
        username: req.body.username,
        password: req.body.password,
        email: req.body.email,
      };
      const result = await userService.save(data);
      console.log("result:", result);
      return res.status(201).json({
        message: "Data login successfully",
        success: true,
        data: result,
      });
    } catch (err) {
      return res.status(500).json({
        message: "internal server error",
        success: false,
      });
    }
  });

  app.post("/api/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      if (!username || !password) {
        return res.status(400).json({
          message: "Invalid username and password",
          success: false,
        });
      }

      const { success, message, user } = await userService.login({
        username,
        password,
      });

      if (!success) {
        return res.status(400).json({
          message,
          success,
        });
      }
      const jwtToken = jwt.sign(
        { username: user.username, _id: user._id },
        process.env.JWT_SECRET,
        {
          expiresIn: "24h",
        }
      );
      return res.status(200).json({
        message: "User login successfully",
        success: true,
        jwtToken,
        username,
      });
    } catch (error) {
      // Handle any errors
      console.error("Error during login:", error);
      return res.status(500).json({
        message: "Invalid username and password",
        success: false,
      });
    }
  });
};

module.exports = { userRoutes };
