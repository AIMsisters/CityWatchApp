const express =
  require("express");

const router =
  express.Router();

const Report =
  require("../models/Report");

router.post(
  "/create-report",

  async (req, res) => {

    try {

      const report =
        new Report(req.body);

      await report.save();

      res.status(201).json({
        message:
          "Report submitted",
        report,
      });

    } catch (error) {

      res.status(500).json({
        message:
          "Failed to submit report",
      });

    }

  }
);

router.get(
  "/reports",

  async (req, res) => {

    try {

      const reports =
        await Report.find()
          .sort({
            createdAt: -1,
          });

      res.json(reports);

    } catch (error) {

      res.status(500).json({
        message:
          "Failed to fetch reports",
      });

    }

  }
);

module.exports = router;