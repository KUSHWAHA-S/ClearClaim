const Notification = require("../models/notificationModel");

const markNotificationAsRead = async (req, res) => {
    try {
      const { notificationId } = req.body;  // The ID of the notification to mark as read
      const userId = req.user.userId;  // Get userId from JWT token
  
      // Find the notification by ID
      const notification = await Notification.findOne({ _id: notificationId, userId });
  
      if (!notification) {
        return res.status(404).json({ message: "Notification not found" });
      }
  
      // Update the read status to true
      notification.read = true;
      await notification.save();
  
      res.status(200).json({ message: "Notification marked as read" });
    } catch (error) {
      console.error("Error marking notification as read:", error);
      res.status(500).json({
        message: "Error marking notification as read",
        error: error.message,
      });
    }
  };

  module.exports = {markNotificationAsRead} ;