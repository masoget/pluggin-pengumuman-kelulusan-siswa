const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
  namaInstansi: {
    type: String,
    required: true
  },
  alamat: {
    type: String,
    required: true
  },
  kota: {
    type: String,
    required: true
  },
  provinsi: {
    type: String,
    required: true
  },
  kodePos: {
    type: String
  },
  email: {
    type: String
  },
  telepon: {
    type: String
  },
  logoPath: {
    type: String
  },
  logoFileName: {
    type: String
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Setting', settingSchema);