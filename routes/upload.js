const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const Surat = require('../models/Surat');
const auth = require('../middleware/auth');

// @route   POST api/surat/upload
// @desc    Upload file surat (image/PDF)
// @access  Private
router.post('/upload', auth, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Tidak ada file yang diupload' });
    }

    // Jika suratId disertakan, update surat yang sudah ada
    if (req.body.suratId) {
      const updatedSurat = await Surat.findByIdAndUpdate(
        req.body.suratId,
        {
          filePath: req.file.path,
          fileName: req.file.filename,
          fileType: req.file.mimetype,
          fileSize: req.file.size
        },
        { new: true }
      );

      if (!updatedSurat) {
        return res.status(404).json({ message: 'Surat tidak ditemukan' });
      }

      return res.json({
        message: 'File surat berhasil diupload',
        surat: updatedSurat
      });
    } else {
      // Buat surat baru dengan file
      const newSurat = new Surat({
        filePath: req.file.path,
        fileName: req.file.filename,
        fileType: req.file.mimetype,
        fileSize: req.file.size,
        // Field lain bisa ditambahkan dari req.body
        nomorSurat: req.body.nomorSurat || `SURAT-${Date.now()}`,
        tanggal: req.body.tanggal || new Date(),
        pengirim: req.body.pengirim || 'Pengirim Default',
        penerima: req.body.penerima || 'Penerima Default',
        perihal: req.body.perihal || 'Perihal Default',
        kategori: req.body.kategori || 'Umum'
      });

      const savedSurat = await newSurat.save();
      
      res.status(201).json({
        message: 'File surat berhasil diupload',
        surat: savedSurat
      });
    }
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/surat/download/:id
// @desc    Download file surat
// @access  Private
router.get('/download/:id', auth, async (req, res) => {
  try {
    const surat = await Surat.findById(req.params.id);
    if (!surat || !surat.filePath) {
      return res.status(404).json({ message: 'File surat tidak ditemukan' });
    }

    // Kirim file ke client
    res.download(surat.filePath, surat.fileName, (err) => {
      if (err) {
        console.error('Error downloading file:', err);
        res.status(500).json({ message: 'Gagal mengunduh file' });
      }
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/surat/view/:id
// @desc    View file surat (untuk ditampilkan di browser)
// @access  Private
router.get('/view/:id', auth, async (req, res) => {
  try {
    const surat = await Surat.findById(req.params.id);
    if (!surat || !surat.filePath) {
      return res.status(404).json({ message: 'File surat tidak ditemukan' });
    }

    // Set header berdasarkan tipe file
    res.setHeader('Content-Type', surat.fileType);
    res.sendFile(surat.filePath);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;