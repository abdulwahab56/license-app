const jwt = require("jsonwebtoken");

const ensureAuthenticated = (req, res, next) => {
  const auth = req.headers["authorization"];
  if (!auth || !auth.startsWith("Bearer ")) {
    return res
      .status(403)
      .json({ message: "Unauthorized, JWT token is required" });
  }

  const token = auth.split(" ")[1]; // Extract the token from "Bearer <token>"

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
    req.user = decoded;
    next();
  } catch (error) {
    console.error("JWT verification error:", error); // Log the error for debugging
    res
      .status(401)
      .json({ message: "Unauthorized, JWT token is wrong or expired" });
  }
};

module.exports = ensureAuthenticated;

// const jwt = require("jsonwebtoken");

// const ensureAunthenticated = (req, res, next) => {
//   const auth = req.headers["authorization"];
//   if (!auth) {
//     res.status(403).json({ message: "unauthorizated , Jwt token is required" });
//   }
//   try {
//     const decode = jwt.verify(auth, process.env.JWT_SECRET);
//     req.user = decode;
//     next();
//   } catch (error) {
//     res
//       .status(401)
//       .json({ message: "unauthorizated , Jwt token wrong or expire" });
//   }
// };

// module.exports = ensureAunthenticated;
