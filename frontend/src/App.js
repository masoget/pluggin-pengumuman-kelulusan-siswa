import React from 'react';
import './App.css';
import SuratManager from './components/SuratManager';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Sistem Informasi Surat Menyurat</h1>
        <p>Platform pengelolaan surat masuk dan keluar</p>
      </header>
      <main>
        <SuratManager />
      </main>
    </div>
  );
}

export default App;