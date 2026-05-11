const {
  registerService,
  loginService,
  getUsersService,
  getAccountService,
} = require("../services/userService");

const handleRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        EC: 1,
        EM: "Missing required fields: name, email, password",
      });
    }

    const result = await registerService(name, email, password);
    return res.status(result.EC === 0 ? 201 : 400).json(result);
  } catch (error) {
    console.error("Register Controller Error:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Internal server error",
    });
  }
};

const handleLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        EC: 1,
        EM: "Missing required fields: email, password",
      });
    }

    const result = await loginService(email, password);
    return res.status(result.EC === 0 ? 200 : 401).json(result);
  } catch (error) {
    console.error("Login Controller Error:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Internal server error",
    });
  }
};

const handleGetUsers = async (req, res) => {
  try {
    const result = await getUsersService();
    return res.status(200).json(result);
  } catch (error) {
    console.error("Get Users Controller Error:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Internal server error",
    });
  }
};

const handleGetAccount = async (req, res) => {
  try {
    const result = await getAccountService(req.user.id);
    return res.status(200).json(result);
  } catch (error) {
    console.error("Get Account Controller Error:", error);
    return res.status(500).json({
      EC: -1,
      EM: "Internal server error",
    });
  }
};

module.exports = {
  handleRegister,
  handleLogin,
  handleGetUsers,
  handleGetAccount,
};
