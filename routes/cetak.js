const express = require('express');
const router = express.Router();
const Surat = require('../models/Surat');
const Setting = require('../models/Setting'); // Model untuk pengaturan kop surat
const TandaTangan = require('../models/TandaTangan'); // Model untuk tanda tangan
const auth = require('../middleware/auth');
const path = require('path');
const fs = require('fs');

// @route   GET api/cetak/surat/:id
// @desc    Generate surat dalam format untuk dicetak
// @access  Private
router.get('/surat/:id', auth, async (req, res) => {
  try {
    const surat = await Surat.findById(req.params.id);
    if (!surat) {
      return res.status(404).json({ message: 'Surat tidak ditemukan' });
    }

    // Ambil pengaturan kop surat
    const setting = await Setting.findOne();
    
    // Ambil tanda tangan untuk surat ini
    const tandaTangan = await TandaTangan.find({ suratId: req.params.id });

    // Baca template surat
    const templatePath = path.join(__dirname, '../templates/surat.hbs');
    let template = fs.readFileSync(templatePath, 'utf8');

    // Ganti placeholder dengan data aktual
    template = template.replace('{{surat.nomorSurat}}', surat.nomorSurat || '');
    template = template.replace('{{formatTanggal surat.tanggal}}', new Date(surat.tanggal).toLocaleDateString('id-ID'));
    template = template.replace('{{surat.penerima}}', surat.penerima || '');
    template = template.replace('{{surat.perihal}}', surat.perihal || '');
    template = template.replace('{{surat.isi}}', surat.isi || surat.perihal || '...');

    if (setting) {
      template = template.replace('{{kop.namaInstansi}}', setting.namaInstansi || '');
      template = template.replace('{{kop.alamat}}', setting.alamat || '');
      template = template.replace('{{kop.kota}}', setting.kota || '');
      template = template.replace('{{kop.provinsi}}', setting.provinsi || '');
      
      if (setting.logoPath) {
        template = template.replace('{{logoPath}}', setting.logoPath);
      } else {
        template = template.replace('{{#if logoPath}}\n        <img src="{{logoPath}}" alt="Logo Instansi">\n        {{/if}}', '');
      }
    } else {
      template = template.replace('{{kop.namaInstansi}}', 'Nama Instansi');
      template = template.replace('{{kop.alamat}}', 'Alamat Instansi');
      template = template.replace('{{kop.kota}}', 'Kota');
      template = template.replace('{{kop.provinsi}}', 'Provinsi');
      template = template.replace('{{#if logoPath}}\n        <img src="{{logoPath}}" alt="Logo Instansi">\n        {{/if}}', '');
    }

    // Ganti placeholder tanda tangan
    let ttdHtml = '';
    if (tandaTangan.length > 0) {
      tandaTangan.forEach(tt => {
        ttdHtml += `
        <div class="ttd-container">
          <p>${tt.jabatan || ''}</p>
          <br><br><br>
          <p><u>${tt.nama || ''}</u></p>
          <p>${tt.nip || ''}</p>
          <p>${tt.pangkat || ''}</p>
        </div>
        `;
      });
    } else {
      // Jika tidak ada tanda tangan, gunakan tanda tangan default
      ttdHtml = `
        <div class="ttd-container">
          <p>Hormat Kami,</p>
          <br><br><br>
          <p>Nama Penanda Tangan</p>
          <p>NIP. 00000000</p>
          <p>Pangkat</p>
        </div>
      `;
    }
    
    template = template.replace('{{#each tandaTangan}}\n            <div class="ttd-container">\n                <p>{{this.jabatan}}</p>\n                <br><br><br>\n                <p><u>{{this.nama}}</u></p>\n                <p>{{this.nip}}</p>\n                <p>{{this.pangkat}}</p>\n            </div>\n            {{/each}}', ttdHtml);

    res.send(template);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/cetak/surat/:id/pdf
// @desc    Generate PDF surat (akan diimplementasikan dengan library PDF)
// @access  Private
router.get('/surat/:id/pdf', auth, async (req, res) => {
  try {
    // Ini akan diimplementasikan setelah kita menambahkan library PDF seperti puppeteer atau pdfkit
    res.status(501).json({ message: 'Fitur PDF sedang dalam pengembangan' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;