// /server/controllers/contentController.js
const multer = require('multer');
const path = require('path');
const Content = require('../models/contentModel');
const generateHash = require('../utils/generateHash');
const fs = require('fs');


// Ensure the 'uploads' directory exists
const uploadsDir = './uploads';
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);  // Create the directory if it doesn't exist
}
// Set up file storage configuration with Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads/');  // Save files to the 'uploads' directory
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));  // Create a unique filename
  },
});

const upload = multer({ storage: storage }).single('file');  // Single file upload

// API endpoint to check if the content is unique based on its hash
const checkContentUnique = async (req, res) => {
  try {
    const { hash } = req.query;  // Extract hash from query parameters

    // Check if the file hash already exists in the database
    const existingContent = await Content.findOne({ fileHash: hash });

    if (existingContent) {
      return res.status(200).json({ isUnique: false });
    }
    return res.status(200).json({ isUnique: true });
  } catch (error) {
    res.status(500).json({ message: 'Error checking content uniqueness' });
  }
};

// API endpoint to upload the content
const uploadContent = async (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
        console.error('Multer error:', err);
      return res.status(400).json({ message: 'File upload failed', error: err.message });
    }

    try {
        
        const { fileHash, title, description, tags, userId } = req.body;
    const file = req.file;
    
    if (!file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    console.log(fileHash)
    // Check if the file hash already exists in the database
    const existingContent = await Content.findOne({ fileHash });
    if (existingContent) {
      return res.status(401).json({ message: 'Content already exists', error: 'File hash match' });
    }
   
    // Save content to the database
    const newContent = new Content({
        userId: userId,
      title: title,
      description: description,
      tags: tags.split(','), // Tags as array
      fileHash: fileHash,
      fileUrl: file.path, // File URL or path in the server
    });
    
    await newContent.save();
    console.log(newContent)
      // Generate the hash of the uploaded file
    //   const fileBuffer = req.file.buffer;
    //   const fileHash = generateHash(fileBuffer);
    //   console.log(req);

    //   // Check if content is unique
    //   const existingContent = await Content.findOne({ fileHash });
    //   if (existingContent) {
    //     return res.status(400).json({ message: 'Content is not unique' });
    //   }

    //   // Save the content to the database
    //   const newContent = new Content({
    //     title: req.body.title,
    //     description: req.body.description,
    //     tags: req.body.tags.split(','),
    //     fileHash,
    //     fileUrl: req.file.path,  // Store the file URL/path
    //   });

    //   await newContent.save();

      return res.status(200).json({ message: 'Content uploaded successfully', content: newContent });
    } catch (error) {
      return res.status(500).json({ message: 'Error uploading content' });
    }
  });
};

module.exports = { uploadContent, checkContentUnique };
