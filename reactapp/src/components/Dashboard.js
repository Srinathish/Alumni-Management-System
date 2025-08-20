import React from 'react';
import { useAlumni } from '../context/AlumniContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { state } = useAlumni();

  const stats = {
    totalAlumni: state.alumni.length,
    savedAlumni: state.savedAlumni.length,
    departments: [...new Set(state.alumni.map(a => a.department))].length,
    companies: [...new Set(state.alumni.map(a => a.company))].length,
    locations: [...new Set(state.alumni.map(a => a.location).filter(l => l))].length
  };

  const recentAlumni = state.alumni.slice(-5).reverse();
  const topCompanies = [...new Set(state.alumni.map(a => a.company))]
    .map(company => ({
      name: company,
      count: state.alumni.filter(a => a.company === company).length
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const departmentStats = [...new Set(state.alumni.map(a => a.department))]
    .map(dept => ({
      name: dept,
      count: state.alumni.filter(a => a.department === dept).length
    }))
    .sort((a, b) => b.count - a.count);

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
        marginBottom: '40px',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
      }}>
        Alumni Dashboard
      </h1>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          padding: '30px',
          textAlign: 'center',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '10px' }}>
            {stats.totalAlumni}
          </h3>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.2rem' }}>Total Alumni</p>
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          padding: '30px',
          textAlign: 'center',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '10px' }}>
            {stats.departments}
          </h3>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.2rem' }}>Departments</p>
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          padding: '30px',
          textAlign: 'center',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '10px' }}>
            {stats.companies}
          </h3>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.2rem' }}>Companies</p>
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          padding: '30px',
          textAlign: 'center',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '10px' }}>
            {stats.locations}
          </h3>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.2rem' }}>Locations</p>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '30px'
      }}>
        {/* Recent Alumni */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          padding: '30px',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginBottom: '20px' }}>
            Recent Alumni
          </h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            {recentAlumni.map(alumni => (
              <Link key={alumni.id} to={`/profile/${alumni.id}`} style={{
                textDecoration: 'none',
                color: 'inherit'
              }}>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '10px',
                  padding: '15px',
                  transition: 'transform 0.3s ease',
                  cursor: 'pointer'
                }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                   onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                  <h4 style={{ color: 'white', fontWeight: 'bold', marginBottom: '5px' }}>
                    {alumni.name}
                  </h4>
                  <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                    {alumni.position} at {alumni.company}
                  </p>
                  <p style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.8rem' }}>
                    {alumni.department} • {alumni.batch}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Top Companies */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          padding: '30px',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginBottom: '20px' }}>
            Top Companies
          </h3>
          <div style={{ display: 'grid', gap: '10px' }}>
            {topCompanies.map((company, index) => (
              <div key={company.name} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '8px',
                padding: '12px 15px'
              }}>
                <span style={{ color: 'white', fontWeight: '500' }}>
                  {index + 1}. {company.name}
                </span>
                <span style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '15px',
                  padding: '4px 10px',
                  fontSize: '0.8rem',
                  color: 'white'
                }}>
                  {company.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Department Distribution */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '15px',
          padding: '30px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          gridColumn: '1 / -1'
        }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginBottom: '20px' }}>
            Department Distribution
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '15px'
          }}>
            {departmentStats.map(dept => (
              <div key={dept.name} style={{
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '10px',
                padding: '15px',
                textAlign: 'center'
              }}>
                <h4 style={{ color: 'white', fontWeight: 'bold', marginBottom: '5px' }}>
                  {dept.name}
                </h4>
                <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '1.2rem' }}>
                  {dept.count} alumni
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
