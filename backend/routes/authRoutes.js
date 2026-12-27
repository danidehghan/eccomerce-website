const authControllers = require("../controllers/auth/authControllers");

const router = require("express").Router();

router.post("/admin-login", authControllers.admin_login);

module.exports = router;
