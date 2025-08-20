import React, { useState } from 'react';
import { useAlumni } from '../context/AlumniContext';
import { Link } from 'react-router-dom';

const AlumniSearch = () => {
  const { state, dispatch } = useAlumni();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchType, setSearchType] = useState('all');

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const results = state.alumni.filter(alumni => {
      switch (searchType) {
        case 'name':
          return alumni.name.toLowerCase().includes(query);
        case 'company':
          return alumni.company.toLowerCase().includes(query);
        case 'department':
          return alumni.department.toLowerCase().includes(query);
        case 'skills':
          return alumni.skills && alumni.skills.some(skill => 
            skill.toLowerCase().includes(query)
          );
        default:
          return (
            alumni.name.toLowerCase().includes(query) ||
            alumni.company.toLowerCase().includes(query) ||
            alumni.department.toLowerCase().includes(query) ||
            alumni.position.toLowerCase().includes(query) ||
            (alumni.skills && alumni.skills.some(skill => 
              skill.toLowerCase().includes(query)
            ))
          );
      }
    });

    setSearchResults(results);
    dispatch({ type: 'SET_SEARCH_RESULTS', payload: results });
  };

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
        Search Alumni
      </h1>

      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '15px',
        padding: '30px',
        marginBottom: '30px',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gap: '15px',
          alignItems: 'end'
        }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'white', fontWeight: 'bold' }}>
              Search Query
            </label>
            <input
              type="text"
              placeholder="Enter search term..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                background: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                fontSize: '16px'
              }}
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'white', fontWeight: 'bold' }}>
              Search By
            </label>
            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
              style={{
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                background: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                fontSize: '16px'
              }}
            >
              <option value="all">All Fields</option>
              <option value="name">Name</option>
              <option value="company">Company</option>
              <option value="department">Department</option>
              <option value="skills">Skills</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleSearch}
          style={{
            width: '100%',
            marginTop: '20px',
            padding: '15px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'transform 0.3s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          Search Alumni
        </button>
      </div>

      {searchResults.length > 0 && (
        <div>
          <h2 style={{
            fontSize: '1.5rem',
            color: 'white',
            marginBottom: '20px'
          }}>
            Search Results ({searchResults.length} found)
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px'
          }}>
            {searchResults.map(alumni => (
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
                {alumni.skills && alumni.skills.length > 0 && (
                  <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                    Skills: {alumni.skills.join(', ')}
                  </p>
                )}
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
        </div>
      )}
    </div>
  );
};

export default AlumniSearch;
