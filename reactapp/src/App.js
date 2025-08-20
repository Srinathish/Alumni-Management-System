import React, { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { AlumniProvider } from "./context/AlumniContext";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import AlumniList from "./components/AlumniList";
import AlumniProfile from "./components/AlumniProfile";
import AlumniSearch from "./components/AlumniSearch";
import RegisterAlumni from "./components/RegisterAlumni";
import SavedAlumni from "./components/SavedAlumni";
import Dashboard from "./components/Dashboard";

function App() {
  useEffect(() => {
    // Load data from localStorage on app start
    const savedData = localStorage.getItem('alumniData');
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      // Load data into context
      // dispatch({ type: 'LOAD_DATA', payload: parsedData });
    }
  }, []);

  return (
    <AlumniProvider>
      <Router>
        <div style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
        }}>
          <Navbar />
          <main style={{ padding: '0', minHeight: 'calc(100vh - 80px)' }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/list" element={<AlumniList />} />
              <Route path="/profile/:id" element={<AlumniProfile />} />
              <Route path="/search" element={<AlumniSearch />} />
              <Route path="/register" element={<RegisterAlumni />} />
              <Route path="/saved" element={<SavedAlumni />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AlumniProvider>
  );
}

export default App;
