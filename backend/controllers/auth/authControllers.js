const adminModel = require("../../models/adminModel");
const { responseReturn } = require("../../utils/response");
const bcrpty = require("bcrypt");
const { createToken } = require("../../utils/tokenCreate");

class authControllers {
  admin_login = async (req, res) => {
    const { email, password } = req.body;
    console.log(email, password);

    try {
      const admin = await adminModel.findOne({ email }).select("+password");

      if (admin) {
        const match = await bcrpty.compare(password, admin.password);
        console.log(match);

        if (match) {
          const token = await createToken({
            id: admin.id,
            role: admin.role,
          });

          res.cookie("accessToken", token, {
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          });
          responseReturn(res, 200, { token, message: "Login Successfully" });
        } else {
          responseReturn(res, 404, { error: "Password Wrong" });
        }
      } else {
        responseReturn(res, 404, { error: "Email Not Found" });
      }
    } catch (e) {
      responseReturn(res, 500, { error: e.message });
    }
  };
  // End Method

  getUser = async (req, res) => {
    const { id, role } = req;
    try {
      if (role === "admin") {
        const user = await adminModel.findById(id);
        responseReturn(re,200,{userInfo: user})
      } else {
        console.log("Sellar Info");
        
      }
    } catch (e) {
      console.log(e.message);
      
    }
  };
  // End getUser Metho
}

module.exports = new authControllers();
