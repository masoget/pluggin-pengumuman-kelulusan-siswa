const express = require('express');
const router = express.Router();
const Template = require('../models/Template');
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');

// @route   GET api/templates
// @desc    Get all templates
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { kategori, isActive } = req.query;
    let query = {};
    
    if (kategori) {
      query.kategori = kategori;
    }
    
    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }
    
    const templates = await Template.find(query).populate('createdBy', 'nama username');
    res.json(templates);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/templates/:id
// @desc    Get template by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const template = await Template.findById(req.params.id).populate('createdBy', 'nama username');
    if (!template) {
      return res.status(404).json({ message: 'Template tidak ditemukan' });
    }
    res.json(template);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST api/templates/upload
// @desc    Upload new template
// @access  Private
router.post('/upload', auth, upload.single('template'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Tidak ada file template yang diupload' });
    }

    const { nama, kategori, deskripsi } = req.body;

    if (!nama || !kategori) {
      return res.status(400).json({ message: 'Nama dan kategori template wajib diisi' });
    }

    const newTemplate = new Template({
      nama,
      kategori,
      deskripsi: deskripsi || '',
      filePath: req.file.path,
      fileName: req.file.filename,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
      createdBy: req.user._id
    });

    await newTemplate.save();

    res.status(201).json({
      message: 'Template berhasil diupload',
      template: newTemplate
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT api/templates/:id
// @desc    Update template
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);
    
    if (!template) {
      return res.status(404).json({ message: 'Template tidak ditemukan' });
    }

    // Hanya pembuat template atau admin yang bisa mengupdate
    if (template.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Akses ditolak' });
    }

    const { nama, kategori, deskripsi, isActive } = req.body;

    const updatedTemplate = await Template.findByIdAndUpdate(
      req.params.id,
      {
        nama: nama || template.nama,
        kategori: kategori || template.kategori,
        deskripsi: deskripsi || template.deskripsi,
        isActive: isActive !== undefined ? isActive : template.isActive
      },
      { new: true }
    ).populate('createdBy', 'nama username');

    res.json({
      message: 'Template berhasil diperbarui',
      template: updatedTemplate
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE api/templates/:id
// @desc    Delete template
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);
    
    if (!template) {
      return res.status(404).json({ message: 'Template tidak ditemukan' });
    }

    // Hanya pembuat template atau admin yang bisa menghapus
    if (template.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Akses ditolak' });
    }

    await Template.findByIdAndDelete(req.params.id);

    res.json({ message: 'Template berhasil dihapus' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/templates/kategori/:kategori
// @desc    Get templates by kategori
// @access  Private
router.get('/kategori/:kategori', auth, async (req, res) => {
  try {
    const templates = await Template.find({ 
      kategori: req.params.kategori,
      isActive: true 
    }).populate('createdBy', 'nama username');
    
    res.json(templates);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;