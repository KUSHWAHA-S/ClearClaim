const Content = require('../models/contentModel');
const User = require('../models/userModel');

// Fetch all content uploaded by all users except loggedin user
const getAllContent = async (req, res) => {
    try {
        const userId = req.user.userId; // from JWT
        // console.log(req.user);
        // Exclude content where user is the logged-in user
        const content = await Content.find({ userId: { $ne: userId } })
          .select('title description tags user')
          .populate('userId', 'username');
    
        res.status(200).json({ content });
      } catch (error) {
        console.error('Error fetching content:', error);
        res.status(500).json({ message: 'Error fetching content' });
      }
};

// 2. Fetch content owned by the logged-in user
const getUserOwnedContent = async (req, res) => {
    try {
      const userId = req.user.userId; // from JWT
      // Only content where user is the logged-in user
      const content = await Content.find({ user: userId })
        .select('title description tags user')
        .populate('user', 'username');
  
      res.status(200).json({ content });
    } catch (error) {
      console.error('Error fetching user content:', error);
      res.status(500).json({ message: 'Error fetching user content' });
    }
  };

module.exports = { getAllContent , getUserOwnedContent };

// try {
//     const content = await Content.find()  // Fetch all content
//       .populate('userId');  // Populate the `user` field with the associated user data

//     res.status(200).json({ content });
//   } catch (error) {
//     console.error('Error fetching all content:', error);
//     res.status(500).json({ message: 'Internal server error', error: error.message });
//   }