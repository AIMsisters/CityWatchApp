const User = require("../models/User");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const sendEmail =
  require("../utils/sendEmail");


// ==========================
// REGISTER USER
// ==========================

const registerUser = async (req, res) => {

  try {

    const { name, email, password } = req.body;

    // ==========================
    // CHECK EMPTY FIELDS
    // ==========================

    if (!name || !email || !password) {

      return res.status(400).json({
        message: "Please fill in all fields",
      });

    }

    // ==========================
    // EMAIL VALIDATION
    // ==========================

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {

      return res.status(400).json({
        message: "Invalid email format",
      });

    }

    // ==========================
    // PASSWORD STRENGTH VALIDATION
    // ==========================

    const strongPassword =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!strongPassword.test(password)) {

      return res.status(400).json({
        message:
          "Password must contain uppercase, lowercase, number and minimum 8 characters",
      });

    }

    // ==========================
    // CHECK IF USER EXISTS
    // ==========================

    const userExists = await User.findOne({
      email,
    });

    if (userExists) {

      return res.status(400).json({
        message: "Email already exists",
      });

    }

    // ==========================
    // HASH PASSWORD
    // ==========================

    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(
      password,
      salt
    );

    // ==========================
    // GENERATE VERIFICATION CODE
    // ==========================

    const verificationCode =
      Math.floor(
        100000 + Math.random() * 900000
      ).toString();

    // ==========================
    // CREATE USER
    // ==========================

    const user = await User.create({

      name,

      email,

      password: hashedPassword,

      verificationCode,

      verificationCodeExpires:
        Date.now() + 10 * 60 * 1000,

    });

    // ==========================
    // SEND VERIFICATION EMAIL
    // ==========================

    await sendEmail(

      email,

      "CityWatch Verification Code",

      `Your verification code is: ${verificationCode}`

    );

    // ==========================
    // SUCCESS RESPONSE
    // ==========================

    res.status(201).json({

      message:
        "Verification code sent successfully",

      email: user.email,

    });

  } catch (error) {

    res.status(500).json({

      message: error.message,

    });

  }

};


// ==========================
// LOGIN USER
// ==========================

const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    // ==========================
    // CHECK EMPTY FIELDS
    // ==========================

    if (!email || !password) {

      return res.status(400).json({
        message: "Please fill in all fields",
      });

    }

    // ==========================
    // FIND USER
    // ==========================

    const user = await User.findOne({ email });

    if (!user) {

      return res.status(400).json({
        message: "Invalid credentials",
      });

    }

    // ==========================
    // CHECK IF VERIFIED
    // ==========================

    if (!user.isVerified) {

      return res.status(400).json({
        message:
          "Please verify your email first",
      });

    }

    // ==========================
    // CHECK PASSWORD
    // ==========================

    const isMatch = await bcrypt.compare(

      password,

      user.password

    );

    if (!isMatch) {

      return res.status(400).json({
        message: "Invalid credentials",
      });

    }

    // ==========================
    // GENERATE TOKEN
    // ==========================

    const token = jwt.sign(

      { id: user._id },

      process.env.JWT_SECRET,

      { expiresIn: "30d" }

    );

    // ==========================
    // SUCCESS RESPONSE
    // ==========================

    res.status(200).json({

      _id: user._id,

      name: user.name,

      email: user.email,

      token,

    });

  } catch (error) {

    res.status(500).json({

      message: error.message,

    });

  }

};

// ==========================
// VERIFY EMAIL
// ==========================

const verifyEmail = async (req, res) => {

  try {

    const { email, code } = req.body;

    // ==========================
    // FIND USER
    // ==========================

    const user = await User.findOne({
      email,
    });

    if (!user) {

      return res.status(400).json({
        message: "User not found",
      });

    }

    // ==========================
    // CHECK CODE
    // ==========================

    if (
      user.verificationCode !== code
    ) {

      return res.status(400).json({
        message: "Invalid verification code",
      });

    }

    // ==========================
    // CHECK EXPIRATION
    // ==========================

    if (
      user.verificationCodeExpires <
      Date.now()
    ) {

      return res.status(400).json({
        message:
          "Verification code expired",
      });

    }

    // ==========================
    // VERIFY USER
    // ==========================

    user.isVerified = true;

    user.verificationCode = null;

    user.verificationCodeExpires =
      null;

    await user.save();

    res.status(200).json({

      message:
        "Email verified successfully",

    });

  } catch (error) {

    res.status(500).json({

      message: error.message,

    });

  }

};

module.exports = {

  registerUser,

  loginUser,

  verifyEmail,

};
