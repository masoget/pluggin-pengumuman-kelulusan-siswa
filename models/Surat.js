const mongoose = require('mongoose');

const suratSchema = new mongoose.Schema({
  nomorSurat: {
    type: String,
    required: true,
    unique: true
  },
  tanggal: {
    type: Date,
    required: true
  },
  pengirim: {
    type: String,
    required: true
  },
  penerima: {
    type: String,
    required: true
  },
  perihal: {
    type: String,
    required: true
  },
  kategori: {
    type: String,
    required: true
  },
  status: {
    type: String,
    default: 'aktif'
  },
  // Menambahkan field untuk file surat
  filePath: {
    type: String
  },
  fileName: {
    type: String
  },
  fileType: {
    type: String
  },
  fileSize: {
    type: Number
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Surat', suratSchema);