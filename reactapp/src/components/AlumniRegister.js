import React from 'react';
import { useNavigate } from 'react-router-dom';

const AlumniRegister = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      maxWidth: '600px',
      margin: '40px auto',
      padding: '20px',
      textAlign: 'center'
    }}>
      <h1 style={{
        fontSize: '2rem',
        color: 'white',
        marginBottom: '20px'
      }}>
        Alumni Registration
      </h1>
      <p style={{ color: 'rgba(255, 255, 255, 0.8)', marginBottom: '30px' }}>
        Use the Register Alumni page to add new alumni to the system.
      </p>
      <button
        onClick={() => navigate('/register')}
        style={{
          padding: '15px 30px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '10px',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        Go to Registration Form
      </button>
    </div>
  );
};

export default AlumniRegister;
