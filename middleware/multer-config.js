const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Make sure the upload folder exists
const uploadPath = path.join(__dirname, '../public/assets/img');
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + file.originalname.replace(/\s/g, '');
    cb(null, uniqueSuffix);
  }
});

const fileFilter = (req, file, cb) => {
  if (!file.mimetype.startsWith('image/')) {
    return cb(new Error('Only image files are allowed!'), false);
  }
  cb(null, true);
};

module.exports = multer({ storage, fileFilter });
