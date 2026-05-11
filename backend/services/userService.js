const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const saltRounds = 10;

const registerService = async (name, email, password) => {
  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return {
        EC: 1,
        EM: "Email already exists",
      };
    }

    // Hash the password
    const hashPassword = await bcrypt.hash(password, saltRounds);

    // Create new user
    const user = await User.create({
      name,
      email,
      password: hashPassword,
    });

    return {
      EC: 0,
      EM: "User registered successfully",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  } catch (error) {
    console.error("Register Service Error:", error);
    return {
      EC: -1,
      EM: "Something went wrong on the server",
    };
  }
};

const loginService = async (email, password) => {
  try {
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return {
        EC: 1,
        EM: "Invalid email or password",
      };
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return {
        EC: 1,
        EM: "Invalid email or password",
      };
    }

    // Generate JWT
    const payload = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    const access_token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE,
    });

    return {
      EC: 0,
      EM: "Login successful",
      access_token,
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  } catch (error) {
    console.error("Login Service Error:", error);
    return {
      EC: -1,
      EM: "Something went wrong on the server",
    };
  }
};

const getUsersService = async () => {
  try {
    const users = await User.find({}).select("-password");
    return {
      EC: 0,
      EM: "Fetched users successfully",
      data: users,
    };
  } catch (error) {
    console.error("Get Users Service Error:", error);
    return {
      EC: -1,
      EM: "Something went wrong on the server",
    };
  }
};

const getAccountService = async (userId) => {
  try {
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return { EC: 1, EM: "User not found" };
    }
    return {
      EC: 0,
      EM: "OK",
      data: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  } catch (error) {
    console.error("Get Account Service Error:", error);
    return { EC: -1, EM: "Something went wrong on the server" };
  }
};

module.exports = {
  registerService,
  loginService,
  getUsersService,
  getAccountService,
};
