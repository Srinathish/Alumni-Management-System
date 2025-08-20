import React, { useState } from 'react';
import { useAlumni } from '../context/AlumniContext';
import { Link } from 'react-router-dom';

const AlumniList = () => {
  const { state, dispatch } = useAlumni();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('');
  const [filterCompany, setFilterCompany] = useState('');

  const departments = [...new Set(state.alumni.map(a => a.department))];
  const companies = [...new Set(state.alumni.map(a => a.company))];

  const filteredAlumni = state.alumni.filter(alumni => {
    const matchesSearch = alumni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alumni.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alumni.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = !filterDepartment || alumni.department === filterDepartment;
    const matchesCompany = !filterCompany || alumni.company === filterCompany;
    
    return matchesSearch && matchesDepartment && matchesCompany;
  });

  const handleSave = (alumni) => {
    if (!state.savedAlumni.find(a => a.id === alumni.id)) {
      dispatch({ type: 'SAVE_ALUMNI', payload: alumni });
    }
  };

  const isSaved = (id) => {
    return state.savedAlumni.some(a => a.id === id);
  };

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '40px auto',
      padding: '20px'
    }}>
      <h1 style={{
        fontSize: '2.5rem',
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
        marginBottom: '40px'
      }}>
        Alumni Directory
      </h1>

      {/* Filters */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '15px',
        padding: '20px',
        marginBottom: '30px',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '15px'
        }}>
          <input
            type="text"
            placeholder="Search by name, company, or position..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              fontSize: '16px'
            }}
          />
          
          <select
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
            style={{
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              fontSize: '16px'
            }}
          >
            <option value="">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>

          <select
            value={filterCompany}
            onChange={(e) => setFilterCompany(e.target.value)}
            style={{
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              fontSize: '16px'
            }}
          >
            <option value="">All Companies</option>
            {companies.map(company => (
              <option key={company} value={company}>{company}</option>
            ))}
          </select>
        </div>
      </div>

      {filteredAlumni.length === 0 ? (
        <div style={{
          textAlign: 'center',
          color: 'white',
          fontSize: '1.2rem'
        }}>
          No alumni found matching your criteria.
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px'
        }}>
          {filteredAlumni.map(alumni => (
            <div key={alumni.id} style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '20px',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <h3 style={{ color: 'white', fontWeight: 'bold', marginBottom: '10px' }}>
                {alumni.name}
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                {alumni.position} at {alumni.company}
              </p>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                {alumni.department} • {alumni.batch}
              </p>
              <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                📍 {alumni.location || 'Location not specified'}
              </p>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '15px'
              }}>
                <Link to={`/profile/${alumni.id}`} style={{
                  textDecoration: 'none',
                  color: 'inherit'
                }}>
                  <button style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '10px 15px',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}>
                    View Profile
                  </button>
                </Link>
                <button
                  onClick={() => handleSave(alumni)}
                  disabled={isSaved(alumni.id)}
                  style={{
                    background: isSaved(alumni.id) ? 'rgba(255, 255, 255, 0.2)' : 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
                    color: isSaved(alumni.id) ? 'rgba(255, 255, 255, 0.5)' : 'black',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '10px 15px',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: isSaved(alumni.id) ? 'not-allowed' : 'pointer'
                  }}
                >
                  {isSaved(alumni.id) ? 'Saved' : 'Save'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AlumniList;
