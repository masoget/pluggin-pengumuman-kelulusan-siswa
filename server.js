const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Koneksi ke MongoDB (gunakan MongoDB Atlas atau MongoDB lokal dalam container)
mongoose.connect(process.env.MONGODB_URI || 'mongodb://admin:password@mongo:27017/surat_menyarat?authSource=admin', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'Kesalahan koneksi ke MongoDB:'));
db.once('open', () => {
  console.log('Berhasil terkoneksi ke MongoDB');
});

// Import routes
const authRoutes = require('./routes/auth');
const suratRoutes = require('./routes/surat');
const userRoutes = require('./routes/user');
const uploadRoutes = require('./routes/upload');
const cetakRoutes = require('./routes/cetak');
const settingsRoutes = require('./routes/settings');
const logoRoutes = require('./routes/logo');
const templateRoutes = require('./routes/templates');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/surat', suratRoutes);
app.use('/api/users', userRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/cetak', cetakRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/logo', logoRoutes);
app.use('/api/templates', templateRoutes);

// Static files
app.use('/uploads', express.static('uploads'));

// Definisi skema surat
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
  }
}, {
  timestamps: true
});

const Surat = mongoose.model('Surat', suratSchema);

// Routes API lama untuk backward compatibility
// Mendapatkan semua surat
app.get('/api/surat', async (req, res) => {
  try {
    const surat = await Surat.find().sort({ createdAt: -1 });
    res.json(surat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mendapatkan surat berdasarkan ID
app.get('/api/surat/:id', async (req, res) => {
  try {
    const surat = await Surat.findById(req.params.id);
    if (!surat) {
      return res.status(404).json({ message: 'Surat tidak ditemukan' });
    }
    res.json(surat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Membuat surat baru
app.post('/api/surat', async (req, res) => {
  try {
    const newSurat = new Surat(req.body);
    const savedSurat = await newSurat.save();
    res.status(201).json(savedSurat);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Mengupdate surat
app.put('/api/surat/:id', async (req, res) => {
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
    res.status(400).json({ message: error.message });
  }
});

// Menghapus surat
app.delete('/api/surat/:id', async (req, res) => {
  try {
    const deletedSurat = await Surat.findByIdAndDelete(req.params.id);
    if (!deletedSurat) {
      return res.status(404).json({ message: 'Surat tidak ditemukan' });
    }
    res.json({ message: 'Surat berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Route utama
app.get('/', (req, res) => {
  res.json({ 
    message: 'Aplikasi Surat Menyurat API', 
    version: '1.0.0',
    endpoints: {
      'GET /api/surat': 'Daftar semua surat',
      'GET /api/surat/:id': 'Detail surat',
      'POST /api/surat': 'Buat surat baru',
      'PUT /api/surat/:id': 'Update surat',
      'DELETE /api/surat/:id': 'Hapus surat',
      'POST /api/auth/login': 'Login user',
      'POST /api/auth/register': 'Register user',
      'GET /api/auth/me': 'Get user data'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Terjadi kesalahan pada server' });
});

// Route 404
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Rute tidak ditemukan' });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});