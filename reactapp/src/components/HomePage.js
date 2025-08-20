import React from 'react';
import { Link } from 'react-router-dom';
import { useAlumni } from '../context/AlumniContext';

export default function HomePage() {
  const { state } = useAlumni();
  
  const stats = {
    totalAlumni: state.alumni.length,
    savedAlumni: state.savedAlumni.length,
    departments: [...new Set(state.alumni.map(a => a.department))].length,
    companies: [...new Set(state.alumni.map(a => a.company))].length
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        color: 'white'
      }}>
        {/* Hero Section */}
        <div style={{
          textAlign: 'center',
          marginBottom: '60px',
          padding: '60px 0'
        }}>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: 'bold',
            marginBottom: '20px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            Alumni Management System
          </h1>
          <p style={{
            fontSize: '1.5rem',
            opacity: 0.9,
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Connect with alumni, explore mentorship opportunities, and build professional networks
          </p>
        </div>

        {/* Stats Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '30px',
          marginBottom: '60px'
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '15px',
            padding: '30px',
            textAlign: 'center',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '10px' }}>
              {stats.totalAlumni}
            </h3>
            <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Total Alumni</p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '15px',
            padding: '30px',
            textAlign: 'center',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '10px' }}>
              {stats.departments}
            </h3>
            <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Departments</p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '15px',
            padding: '30px',
            textAlign: 'center',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '10px' }}>
              {stats.companies}
            </h3>
            <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Companies</p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '15px',
            padding: '30px',
            textAlign: 'center',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '10px' }}>
              {stats.savedAlumni}
            </h3>
            <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Saved Alumni</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px'
        }}>
          <Link to="/register" style={{
            textDecoration: 'none',
            color: 'inherit'
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '40px',
              textAlign: 'center',
              border: '1px solid rgba(255,255,255,0.2)',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
               onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '10px' }}>
                Register Alumni
              </h3>
              <p style={{ opacity: 0.9 }}>Add new alumni to the system</p>
            </div>
          </Link>

          <Link to="/search" style={{
            textDecoration: 'none',
            color: 'inherit'
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '40px',
              textAlign: 'center',
              border: '1px solid rgba(255,255,255,0.2)',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
               onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '10px' }}>
                Search Alumni
              </h3>
              <p style={{ opacity: 0.9 }}>Find alumni by various criteria</p>
            </div>
          </Link>

          <Link to="/dashboard" style={{
            textDecoration: 'none',
            color: 'inherit'
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '40px',
              textAlign: 'center',
              border: '1px solid rgba(255,255,255,0.2)',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
               onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '10px' }}>
                Dashboard
              </h3>
              <p style={{ opacity: 0.9 }}>View analytics and insights</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
