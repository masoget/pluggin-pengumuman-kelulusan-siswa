const multer = require('multer');
const path = require('path');

// Konfigurasi storage untuk multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Folder untuk menyimpan file upload
  },
  filename: function (req, file, cb) {
    // Membuat nama file unik dengan timestamp
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'surat-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// Filter file untuk membatasi jenis file yang diizinkan
const fileFilter = (req, file, cb) => {
  // Izinkan file gambar dan PDF
  if (file.mimetype.startsWith('image/') || file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Hanya file gambar dan PDF yang diperbolehkan!'), false);
  }
};

// Konfigurasi multer
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // Batas ukuran file: 5MB
  },
  fileFilter: fileFilter
});

module.exports = upload;