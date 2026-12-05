// File Path: my-website/backend/routes/uploadRoutes.js
import path from 'path';
import express from 'express';
import multer from 'multer';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Configure how files are stored
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/'); // Save files to the 'uploads' folder
  },
  filename(req, file, cb) {
    // Create a unique filename to prevent overwriting
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

// Function to check that the file is an image
function checkFileType(file, cb) {
  const filetypes = /jpg|jpeg|png/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Images only! (jpg, jpeg, png)'));
  }
}

// Initialize the upload middleware with our configuration
const upload = multer({
  storage,
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
});

// Define the upload route. It will be protected.
// 'image' is the name of the form field for the file.
router.post('/', protect, upload.single('image'), (req, res) => {
  res.send({
    message: 'Image Uploaded',
    // Send back the path where the image was saved
    image: `/${req.file.path.replace(/\\/g, "/")}`, // Standardize path slashes
  });
});

export default router;