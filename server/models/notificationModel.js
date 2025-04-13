const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  fromUser: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },   // Triggered by
  toUser:   { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },   // Notification for
  contentId: { type: mongoose.Schema.Types.ObjectId, ref: "Content", required: true },

  type: {
    type: String,
    enum: ["LICENSE_REQUESTED", "LICENSE_GRANTED", "LICENSE_PENDING"],
    required: true
  },
  message: { type: String, required: true },

  read: { type: Boolean, default: false }
}, { timestamps: true }); // Adds createdAt and updatedAt automatically

const Notification = mongoose.model('Notification', notificationSchema);

module.exports = Notification;