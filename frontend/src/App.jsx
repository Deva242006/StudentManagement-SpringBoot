import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import SearchPage from './components/SearchPage';
import UploadPhoto from './components/UploadPhoto';

export default function App() {
  return (
    <Router>
      <div className="mesh-bg" />
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <Navbar />
        <main style={{
          marginLeft: 230,
          flex: 1,
          padding: '36px 40px',
          position: 'relative',
          zIndex: 1,
          minWidth: 0,
        }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/add" element={<StudentForm />} />
            <Route path="/edit/:id" element={<StudentForm />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/upload" element={<UploadPhoto />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
