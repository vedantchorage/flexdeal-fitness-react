import React from 'react';
import { FaCheckCircle, FaTruck, FaHeadset, FaRupeeSign } from 'react-icons/fa';

const features = [
  { icon: FaCheckCircle, title: 'Quality Assurance', description: 'All products undergo 7-stage quality checks for maximum durability and performance.' },
  { icon: FaTruck, title: 'Fast Delivery', description: 'Pan-India delivery within 3-5 business days via our premium logistics network.' },
  { icon: FaHeadset, title: 'Expert Support', description: 'Dedicated fitness experts available 6 days/week for personalized guidance.' },
  { icon: FaRupeeSign, title: 'Value Pricing', description: 'Premium quality at competitive prices with exclusive member discounts.' }
];

const WhyChooseUs = () => {
  return (
    <section className="why-choose-us" style={{ padding: '60px 20px', background: '#f9f9f9', textAlign: 'center' }}>
      <div className="container">
        <div className="section-header">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', color: '#1a2a6c' }}>
            Why Choose FlexDeal Fitness?
          </h2>
          <p className="subtitle" style={{ fontSize: '1.1rem', color: '#777', marginBottom: '40px' }}>
            With countless options in the market, here's what sets us apart
          </p>
        </div>

        <div
          className="features-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '20px',
            maxWidth: '1200px',
            margin: '0 auto'
          }}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card"
              style={{
                background: '#fff',
                borderRadius: '12px',
                padding: '20px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                transition: 'transform 0.3s ease'
              }}
            >
              <div
                className="feature-icon"
                style={{
                  width: '70px',
                  height: '70px',
                  margin: '0 auto 25px',
                  background: 'linear-gradient(135deg, #1a2a6c, #3a4a8c)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '1.8rem'
                }}
              >
                <feature.icon />
              </div>

              <h3 style={{ fontSize: '1.3rem', color: '#1a2a6c', marginBottom: '15px' }}>
                {feature.title}
              </h3>

              <p style={{ color: '#666', lineHeight: '1.7', fontSize: '0.95rem' }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;