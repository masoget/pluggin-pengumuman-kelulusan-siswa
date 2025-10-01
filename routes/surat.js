const express = require('express');
const router = express.Router();
const Surat = require('../models/Surat'); // Pastikan model Surat sudah dibuat
const auth = require('../middleware/auth');

// @route   GET api/surat
// @desc    Get all surat
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const surat = await Surat.find().sort({ createdAt: -1 });
    res.json(surat);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/surat/:id
// @desc    Get surat by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const surat = await Surat.findById(req.params.id);
    if (!surat) {
      return res.status(404).json({ message: 'Surat tidak ditemukan' });
    }
    res.json(surat);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST api/surat
// @desc    Create new surat
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const newSurat = new Surat(req.body);
    const savedSurat = await newSurat.save();
    res.status(201).json(savedSurat);
  } catch (error) {
    console.error(error.message);
    res.status(400).json({ message: 'Server error' });
  }
});

// @route   PUT api/surat/:id
// @desc    Update surat
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const updatedSurat = await Surat.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedSurat) {
      return res.status(404).json({ message: 'Surat tidak ditemukan' });
    }
    res.json(updatedSurat);
  } catch (error) {
    console.error(error.message);
    res.status(400).json({ message: 'Server error' });
  }
});

// @route   DELETE api/surat/:id
// @desc    Delete surat
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const deletedSurat = await Surat.findByIdAndDelete(req.params.id);
    if (!deletedSurat) {
      return res.status(404).json({ message: 'Surat tidak ditemukan' });
    }
    res.json({ message: 'Surat berhasil dihapus' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;