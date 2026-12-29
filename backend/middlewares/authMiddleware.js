const jwt = require("jsonwebtoken");

module.exports.authMiddleware = async (req, res, nex) => {
  const { accessToken } = req.cookies;

  if (!accessToken) {
    return res.status(409).json({ error: "Please Login First" });
  } else {
    try {
      const decodeToken = await jwt.verify(accessToken, process.env.SECRET);
      req.roke = decodeToken.role;
      req.id = decodeToken.id;
      nex();
    } catch (e) {
      return res.status(409).json({ error: "Please Login" });
    }
  }
};
