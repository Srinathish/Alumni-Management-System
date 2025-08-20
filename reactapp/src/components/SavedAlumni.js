import React from 'react';
import { useAlumni } from '../context/AlumniContext';
import { Link } from 'react-router-dom';

const SavedAlumni = () => {
  const { state, dispatch } = useAlumni();
  const savedAlumni = state.savedAlumni;

  const handleRemove = (id) => {
    dispatch({ type: 'UNSAVE_ALUMNI', payload: id });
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
        Saved Alumni
      </h1>

      {savedAlumni.length === 0 ? (
        <div style={{
          textAlign: 'center',
          color: 'white',
          fontSize: '1.2rem'
        }}>
          No saved alumni yet. Start exploring and save alumni profiles!
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px'
        }}>
          {savedAlumni.map(alumni => (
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
                  onClick={() => handleRemove(alumni.id)}
                  style={{
                    background: 'linear-gradient(135deg, #ff6b6b 0%, #ff8c8c 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '10px 15px',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedAlumni;
