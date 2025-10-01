import React from 'react';
import './SuratList.css';

const SuratList = ({ suratList, onEdit, onDelete }) => {
  // Pastikan suratList adalah array sebelum menggunakan map
  const suratArray = Array.isArray(suratList) ? suratList : [];

  if (suratArray.length === 0) {
    return <div className="no-surat">Belum ada data surat</div>;
  }

  return (
    <div className="surat-list">
      <h3>Daftar Surat</h3>
      <table className="surat-table">
        <thead>
          <tr>
            <th>Nomor Surat</th>
            <th>Tanggal</th>
            <th>Pengirim</th>
            <th>Penerima</th>
            <th>Perihal</th>
            <th>Kategori</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {suratArray.map((surat) => (
            <tr key={surat._id}>
              <td>{surat.nomorSurat}</td>
              <td>{new Date(surat.tanggal).toLocaleDateString()}</td>
              <td>{surat.pengirim}</td>
              <td>{surat.penerima}</td>
              <td>{surat.perihal}</td>
              <td>{surat.kategori}</td>
              <td>
                <span className={`status-badge ${surat.status}`}>
                  {surat.status}
                </span>
              </td>
              <td>
                <button 
                  className="btn btn-edit" 
                  onClick={() => onEdit(surat)}
                >
                  Edit
                </button>
                <button 
                  className="btn btn-delete" 
                  onClick={() => onDelete(surat._id)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SuratList;