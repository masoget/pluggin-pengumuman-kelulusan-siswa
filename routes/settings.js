const express = require('express');
const router = express.Router();
const Setting = require('../models/Setting');
const auth = require('../middleware/auth');

// @route   GET api/settings
// @desc    Get application settings
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const setting = await Setting.findOne();
    if (!setting) {
      // Jika belum ada setting, buat default
      const defaultSetting = new Setting({
        namaInstansi: 'Nama Instansi Default',
        alamat: 'Alamat Instansi Default',
        kota: 'Kota',
        provinsi: 'Provinsi',
        updatedBy: req.user._id
      });
      
      await defaultSetting.save();
      return res.json(defaultSetting);
    }
    
    res.json(setting);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT api/settings
// @desc    Update application settings
// @access  Private (admin only)
router.put('/', auth, async (req, res) => {
  try {
    // Hanya admin yang bisa mengupdate setting
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Akses ditolak' });
    }

    const {
      namaInstansi,
      alamat,
      kota,
      provinsi,
      kodePos,
      email,
      telepon
    } = req.body;

    // Cek apakah setting sudah ada
    let setting = await Setting.findOne();
    
    if (setting) {
      // Update setting yang sudah ada
      setting = await Setting.findOneAndUpdate(
        {},
        {
          namaInstansi,
          alamat,
          kota,
          provinsi,
          kodePos,
          email,
          telepon,
          updatedBy: req.user._id
        },
        { new: true }
      );
    } else {
      // Buat setting baru
      setting = new Setting({
        namaInstansi,
        alamat,
        kota,
        provinsi,
        kodePos,
        email,
        telepon,
        updatedBy: req.user._id
      });
      
      await setting.save();
    }
    
    res.json(setting);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;