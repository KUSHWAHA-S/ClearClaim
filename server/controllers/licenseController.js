const Content = require("../models/contentModel");
const User = require("../models/userModel");
const License = require("../models/licenseModel"); // Import License model
const Notification = require("../models/notificationModel");

const getLicenseStatus = async (req, res) => {
  try {
    const userId = req.user.userId;

    const licenseStatuses = await License.find({ userId }).populate(
      "contentId",
      "title"
    );

    res.status(200).json({ licenseStatuses });
  } catch (error) {
    console.error("Error fetching license status:", error);
    res.status(500).json({ message: "Error fetching license status" });
  }
};

// Request a license for content
const requestLicense = async (req, res) => {
  try {
    const { contentId } = req.body; // Content ID for which the user wants to request a license
    const userId = req.user.userId; // Get userId from JWT token (authenticated user)

    // Find the content by ID
    const content = await Content.findById(contentId);

    if (!content) {
      return res.status(404).json({ message: "Content not found" });
    }

    // Check if the user is the content owner
    if (content.userId.toString() === userId) {
      return res
        .status(400)
        .json({
          message: "You cannot request a license for your own content.",
        });
    }

    // Check if the user has already licensed this content (using unique index)
    const existingLicense = await License.findOne({ userId, contentId });

    if (existingLicense) {
      return res
        .status(400)
        .json({
          message: "You have already requested a license for this content.",
        });
    }

    // Create a new license record for the user
    const newLicense = new License({
      userId,
      contentId,
      licenseStatus: "granted", // Mark the license as granted
    });

    await newLicense.save();

    const fromUser = await User.findById(userId);
    console.log("Creating notification with:", {
      fromUser: req.user.userId,
      toUser: content.userId.toString(),
      contentId: content._id,
      type: "LICENSE_REQUESTED",
      message: `${fromUser.name} has requested a license for "${content.title}".`
    });
    try {
      await Notification.create({
        fromUser: req.user.userId,
        toUser: content.userId.toString(),
        contentId: content._id,
        type: "LICENSE_REQUESTED",
        message: `${fromUser.name} has requested a license for "${content.title}".`
      });
    } catch (notifErr) {
      console.error("Failed to create notification:", notifErr);
    }

    res.status(200).json({ message: "License granted successfully", content });
  } catch (error) {
    console.error("Error processing license request:", error);
    res
      .status(500)
      .json({
        message: "Error processing license request",
        error: error.message,
      });
  }
};

module.exports = { requestLicense, getLicenseStatus };
