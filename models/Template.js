const mongoose = require('mongoose');

const templateSchema = new mongoose.Schema({
  nama: {
    type: String,
    required: true
  },
  kategori: {
    type: String,
    required: true
  },
  deskripsi: {
    type: String
  },
  filePath: {
    type: String,
    required: true
  },
  fileName: {
    type: String,
    required: true
  },
  fileType: {
    type: String,
    required: true
  },
  fileSize: {
    type: Number,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Template', templateSchema);