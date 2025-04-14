const Notification = require("../models/notificationModel");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const getNotifications = async (req, res) => {
  const userId = req.user.userId;
  try {
    const notifications = await Notification.find({ toUser: userId })
      .sort({ createdAt: -1 })
      .populate('fromUser', 'name')
      .populate('contentId', 'title');

      res.json(notifications);
      console.log(notifications)
      console.log(userId)
  } catch (err) {
    console.error("Failed to fetch notifications:", err)
    res.status(500).json({ message: 'Failed to fetch notifications' });
}
};

const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) return res.status(404).json({ message: 'Not found' });

    notification.read = true;
    notification._id = req.params.id;
    notification.toUser = req.user.id;
    await notification.save();

    res.json(notification);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
// const markNotificationAsRead = async (req, res) => {
//     try {
//       const { notificationId } = req.body;  // The ID of the notification to mark as read
//       const userId = req.user.userId;  // Get userId from JWT token
  
//       // Find the notification by ID
//       const notification = await Notification.findOne({ _id: notificationId, userId });
  
//       if (!notification) {
//         return res.status(404).json({ message: "Notification not found" });
//       }
  
//       // Update the read status to true
//       notification.read = true;
//       await notification.save();
  
//       res.status(200).json({ message: "Notification marked as read" });
//     } catch (error) {
//       console.error("Error marking notification as read:", error);
//       res.status(500).json({
//         message: "Error marking notification as read",
//         error: error.message,
//       });
//     }
//   };

  module.exports = {getNotifications, markAsRead} ;