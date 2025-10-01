import React, { useState, useEffect } from 'react';
import './SuratForm.css';

const SuratForm = ({ surat, onSave, onCancel, isEditing }) => {
  const [formData, setFormData] = useState({
    nomorSurat: '',
    tanggal: '',
    pengirim: '',
    penerima: '',
    perihal: '',
    kategori: '',
    status: 'aktif'
  });

  useEffect(() => {
    if (isEditing && surat) {
      setFormData({
        nomorSurat: surat.nomorSurat || '',
        tanggal: surat.tanggal ? new Date(surat.tanggal).toISOString().split('T')[0] : '',
        pengirim: surat.pengirim || '',
        penerima: surat.penerima || '',
        perihal: surat.perihal || '',
        kategori: surat.kategori || '',
        status: surat.status || 'aktif'
      });
    } else {
      setFormData({
        nomorSurat: '',
        tanggal: '',
        pengirim: '',
        penerima: '',
        perihal: '',
        kategori: '',
        status: 'aktif'
      });
    }
  }, [surat, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="surat-form-container">
      <h3>{isEditing ? 'Edit Surat' : 'Tambah Surat Baru'}</h3>
      <form onSubmit={handleSubmit} className="surat-form">
        <div className="form-group">
          <label htmlFor="nomorSurat">Nomor Surat:</label>
          <input
            type="text"
            id="nomorSurat"
            name="nomorSurat"
            value={formData.nomorSurat}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="tanggal">Tanggal:</label>
          <input
            type="date"
            id="tanggal"
            name="tanggal"
            value={formData.tanggal}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="pengirim">Pengirim:</label>
          <input
            type="text"
            id="pengirim"
            name="pengirim"
            value={formData.pengirim}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="penerima">Penerima:</label>
          <input
            type="text"
            id="penerima"
            name="penerima"
            value={formData.penerima}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="perihal">Perihal:</label>
          <input
            type="text"
            id="perihal"
            name="perihal"
            value={formData.perihal}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="kategori">Kategori:</label>
          <select
            id="kategori"
            name="kategori"
            value={formData.kategori}
            onChange={handleChange}
            required
          >
            <option value="">Pilih Kategori</option>
            <option value="Dinas">Dinas</option>
            <option value="Pribadi">Pribadi</option>
            <option value="Penting">Penting</option>
            <option value="Rahasia">Rahasia</option>
            <option value="Umum">Umum</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="status">Status:</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="aktif">Aktif</option>
            <option value="arsip">Arsip</option>
            <option value="selesai">Selesai</option>
            <option value="dibatalkan">Dibatalkan</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-save">
            {isEditing ? 'Update Surat' : 'Simpan Surat'}
          </button>
          <button type="button" className="btn btn-cancel" onClick={onCancel}>
            Batal
          </button>
        </div>
      </form>
    </div>
  );
};

export default SuratForm;