const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  tags: [String],
  fileHash: { type: String, unique: true, required: true },  // Store file hash
  fileUrl: { type: String, required: true },  // Store the file URL
  createdAt: { type: Date, default: Date.now },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },  // Reference to the User model
}, { timestamps: true });

const Content = mongoose.model('Content', contentSchema);

module.exports = Content;