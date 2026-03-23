import React from 'react';
import { Link } from 'react-router-dom';

const Breadcrumb = ({ items }) => {
  return (
    <div className="breadcrumb" style={{ padding: '1rem 5%', background: '#e2e8f0', fontSize: '0.9rem' }}>
      {items.map((item, index) => (
        <span key={index}>
          {index > 0 && <span style={{ margin: '0 0.5rem', color: '#718096' }}>/</span>}
          {item.link ? (
            <Link to={item.link} style={{ color: '#718096', textDecoration: 'none' }}>{item.label}</Link>
          ) : (
            <span style={{ color: '#2d3748' }}>{item.label}</span>
          )}
        </span>
      ))}
    </div>
  );
};

export default Breadcrumb;