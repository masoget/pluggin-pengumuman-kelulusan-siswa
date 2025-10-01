const express = require('express');
const router = express.Router();
const Setting = require('../models/Setting');
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');

// @route   POST api/settings/logo
// @desc    Upload logo instansi
// @access  Private (admin only)
router.post('/logo', auth, upload.single('logo'), async (req, res) => {
  try {
    // Hanya admin yang bisa upload logo
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Akses ditolak' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'Tidak ada file yang diupload' });
    }

    // Cek apakah setting sudah ada
    let setting = await Setting.findOne();
    
    if (setting) {
      // Update setting dengan logo baru
      setting = await Setting.findOneAndUpdate(
        {},
        {
          logoPath: req.file.path,
          logoFileName: req.file.filename,
          updatedBy: req.user._id
        },
        { new: true }
      );
    } else {
      // Buat setting baru dengan logo
      setting = new Setting({
        logoPath: req.file.path,
        logoFileName: req.file.filename,
        updatedBy: req.user._id,
        namaInstansi: 'Nama Instansi Default',
        alamat: 'Alamat Instansi Default',
        kota: 'Kota',
        provinsi: 'Provinsi'
      });
      
      await setting.save();
    }
    
    res.json({
      message: 'Logo berhasil diupload',
      setting: setting
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;