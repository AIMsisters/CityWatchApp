const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const reportRoutes = require("./routes/reportRoutes");

const User = require("./models/User");
const Report = require("./models/Report");

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ================= ROUTES =================

// Auth routes
app.use("/api/auth", authRoutes);

// Report routes
app.use("/api", reportRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("CityWatch API Running");
});

// ================= PROFILE UPDATE =================

app.put("/api/update-profile", async (req, res) => {
  try {
    const { email, name, profileImage } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Update fields
    if (name) user.name = name;
    if (profileImage) user.profileImage = profileImage;

    // Save user
    await user.save();

    res.status(200).json({
      message: "Profile updated successfully",
      user,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});

// ================= USER STATS =================

app.get("/api/stats/:email", async (req, res) => {
  try {
    const email = req.params.email;

    // TOTAL REPORTS
    const reports = await Report.countDocuments({
      userEmail: email,
    });

    // RESOLVED REPORTS
    const resolved = await Report.countDocuments({
      userEmail: email,
      status: "Resolved",
    });

    // PENDING REPORTS
    const pending = await Report.countDocuments({
      userEmail: email,
      status: "Pending",
    });

    res.json({
      reports,
      resolved,
      pending,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});

// ================= SERVER =================

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});