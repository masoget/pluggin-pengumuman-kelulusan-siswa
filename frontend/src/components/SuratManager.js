import React, { useState, useEffect } from 'react';
import SuratList from './SuratList';
import SuratForm from './SuratForm';
import './SuratManager.css';

const SuratManager = () => {
  const [suratList, setSuratList] = useState([]);
  const [currentSurat, setCurrentSurat] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Ambil data surat dari API
  useEffect(() => {
    fetchSurat();
  }, []);

  const fetchSurat = async () => {
    try {
      const response = await fetch('/api/surat');
      const data = await response.json();
      
      // Pastikan data adalah array sebelum diset
      if (Array.isArray(data)) {
        setSuratList(data);
      } else if (data && typeof data === 'object' && Array.isArray(data.surat)) {
        // Jika data berupa objek dengan properti surat sebagai array
        setSuratList(data.surat);
      } else {
        console.error('Unexpected data format received from API:', data);
        setSuratList([]);
      }
    } catch (error) {
      console.error('Error fetching surat:', error);
      setSuratList([]);
    }
  };

  const handleEdit = (surat) => {
    setCurrentSurat(surat);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus surat ini?')) {
      try {
        const response = await fetch(`/api/surat/${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          fetchSurat(); // Refresh data
        } else {
          console.error('Error deleting surat');
        }
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  const handleSave = async (suratData) => {
    try {
      let response;
      
      if (isEditing && currentSurat) {
        // Update surat
        response = await fetch(`/api/surat/${currentSurat._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(suratData),
        });
      } else {
        // Create surat baru
        response = await fetch('/api/surat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(suratData),
        });
      }

      if (response.ok) {
        const result = await response.json();
        console.log('Surat saved:', result);
        fetchSurat(); // Refresh data
        setShowForm(false);
        setCurrentSurat(null);
        setIsEditing(false);
      } else {
        console.error('Error saving surat');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setCurrentSurat(null);
    setIsEditing(false);
  };

  const handleAddNew = () => {
    setCurrentSurat(null);
    setIsEditing(false);
    setShowForm(true);
  };

  return (
    <div className="surat-manager">
      <div className="surat-manager-header">
        <h2>Manajemen Surat</h2>
        <button className="btn btn-primary" onClick={handleAddNew}>
          Tambah Surat Baru
        </button>
      </div>

      {showForm ? (
        <SuratForm 
          surat={currentSurat}
          onSave={handleSave}
          onCancel={handleCancel}
          isEditing={isEditing}
        />
      ) : (
        <SuratList 
          suratList={suratList}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default SuratManager;