import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAlumni } from '../context/AlumniContext';

const AlumniProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useAlumni();
  
  const alumni = state.alumni.find(a => a.id === id);

  if (!alumni) {
    return (
      <div style={{
        maxWidth: '600px',
        margin: '40px auto',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1>Alumni not found</h1>
        <button
          onClick={() => navigate('/list')}
          style={{
            marginTop: '20px',
            padding: '10px 20px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Back to Alumni List
        </button>
      </div>
    );
  }

  const handleSave = () => {
    if (!state.savedAlumni.find(a => a.id === alumni.id)) {
      dispatch({ type: 'SAVE_ALUMNI', payload: alumni });
    }
  };

  const isSaved = state.savedAlumni.some(a => a.id === alumni.id);

  return (
    <div style={{
      maxWidth: '800px',
      margin: '40px auto',
      padding: '20px'
    }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: '20px',
          padding: '10px 20px',
          background: 'rgba(255, 255, 255, 0.1)',
          color: 'white',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '8px',
          cursor: 'pointer'
        }}
      >
        ← Back
      </button>

      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        padding: '40px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        color: 'white'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '30px'
        }}>
          <div>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              marginBottom: '10px'
            }}>
              {alumni.name}
            </h1>
            <p style={{
              fontSize: '1.3rem',
              color: 'rgba(255, 255, 255, 0.8)',
              marginBottom: '5px'
            }}>
              {alumni.position} at {alumni.company}
            </p>
            <p style={{
              color: 'rgba(255, 255, 255, 0.7)'
            }}>
              {alumni.department} • {alumni.batch}
            </p>
          </div>
          
          <button
            onClick={handleSave}
            disabled={isSaved}
            style={{
              background: isSaved ? 'rgba(255, 255, 255, 0.2)' : 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
              color: isSaved ? 'rgba(255, 255, 255, 0.5)' : 'black',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 20px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: isSaved ? 'not-allowed' : 'pointer'
            }}
          >
            {isSaved ? 'Saved' : 'Save Alumni'}
          </button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px'
        }}>
          <div>
            <h3 style={{
              fontSize: '1.3rem',
              fontWeight: 'bold',
              marginBottom: '15px',
              color: 'rgba(255, 255, 255, 0.9)'
            }}>
              Contact Information
            </h3>
            <div style={{ display: 'grid', gap: '10px' }}>
              <p><strong>Email:</strong> {alumni.email}</p>
              {alumni.phone && <p><strong>Phone:</strong> {alumni.phone}</p>}
              {alumni.linkedin && (
                <p>
                  <strong>LinkedIn:</strong>{' '}
                  <a 
                    href={alumni.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ color: '#667eea' }}
                  >
                    View Profile
                  </a>
                </p>
              )}
            </div>
          </div>

          <div>
            <h3 style={{
              fontSize: '1.3rem',
              fontWeight: 'bold',
              marginBottom: '15px',
              color: 'rgba(255, 255, 255, 0.9)'
            }}>
              Professional Details
            </h3>
            <div style={{ display: 'grid', gap: '10px' }}>
              <p><strong>Company:</strong> {alumni.company}</p>
              <p><strong>Position:</strong> {alumni.position}</p>
              <p><strong>Location:</strong> {alumni.location || 'Not specified'}</p>
            </div>
          </div>

          <div>
            <h3 style={{
              fontSize: '1.3rem',
              fontWeight: 'bold',
              marginBottom: '15px',
              color: 'rgba(255, 255, 255, 0.9)'
            }}>
              Academic Background
            </h3>
            <div style={{ display: 'grid', gap: '10px' }}>
              <p><strong>Department:</strong> {alumni.department}</p>
              <p><strong>Batch:</strong> {alumni.batch}</p>
            </div>
          </div>

          {alumni.skills && alumni.skills.length > 0 && (
            <div>
              <h3 style={{
                fontSize: '1.3rem',
                fontWeight: 'bold',
                marginBottom: '15px',
                color: 'rgba(255, 255, 255, 0.9)'
              }}>
                Skills
              </h3>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px'
              }}>
                {alumni.skills.map((skill, index) => (
                  <span key={index} style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    color: 'white',
                    padding: '5px 12px',
                    borderRadius: '15px',
                    fontSize: '0.9rem'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {alumni.achievements && alumni.achievements.length > 0 && (
            <div>
              <h3 style={{
                fontSize: '1.3rem',
                fontWeight: 'bold',
                marginBottom: '15px',
                color: 'rgba(255, 255, 255, 0.9)'
              }}>
                Achievements
              </h3>
              <ul style={{
                listStyle: 'none',
                padding: 0
              }}>
                {alumni.achievements.map((achievement, index) => (
                  <li key={index} style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    padding: '10px',
                    marginBottom: '8px',
                    borderRadius: '8px',
                    color: 'rgba(255, 255, 255, 0.9)'
                  }}>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AlumniProfile;
