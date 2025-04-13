const mongoose = require('mongoose');

const licenseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },  // Foreign key to User
  contentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Content', required: true },  // Foreign key to Content
  licenseStatus: { 
    type: String, 
    enum: ['pending', 'granted'], 
    default: 'pending', 
    required: true 
  },  // License status (pending or granted)
  requestDate: { type: Date, default: Date.now },  // Date when the license was requested
}, { timestamps: true });

// Ensure uniqueness of userId and contentId combination
licenseSchema.index({ userId: 1, contentId: 1 }, { unique: true });  // Prevent duplicate licenses

const License = mongoose.model('License', licenseSchema);

module.exports = License;