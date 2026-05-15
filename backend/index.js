const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ message: "server is running" });
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});

app.put("/update-profile", (req, res) => {
  const { name, email } = req.body;

  console.log("Updating:", name, email);

  res.json({ message: "Profile updated successfully" });
});

app.get("/stats", (req, res) => {
  res.json({
    reports: 12,
    resolved: 5,
    inProgress: 3,
  });
});

// ==========================
// UPDATE PROFILE
// ==========================

app.put("/api/update-profile", async (req, res) => {

  try {

    const {
      email,
      name,
      profileImage,
    } = req.body;

    // FIND USER
    const user =
      await User.findOne({ email });

    if (!user) {

      return res.status(404).json({
        message: "User not found",
      });

    }

    // UPDATE USER
    user.name = name;

    // SAVE PROFILE IMAGE
    if (profileImage) {

      user.profileImage =
        profileImage;

    }

    // SAVE TO DATABASE
    await user.save();

    res.status(200).json({

      message:
        "Profile updated successfully",

      user,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message:
        "Server error",
    });

  }

});