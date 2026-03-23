import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const pinLoadedBrands = [
  { id: 1, name: 'Firm Cyber', image: 'https://welcarefitness.com/image/cache/catalog/FMDS01%20CHEST%20SHOULDER%20PRESS-1000x1000.jpg', link: '/pin-loaded/firm-cyber' },
  { id: 2, name: 'Firm', image: 'https://welcarefitness.com/image/cache/catalog/FM8003%20PEC%20FLY%20%20REAR%20DELT-1000x1000.jpg', link: '/pin-loaded/firm' },
  { id: 3, name: 'Endura', image: 'https://welcarefitness.com/image/cache/catalog/WA0031-1000x1000.jpg', link: '/pin-loaded/endura' },
  { id: 4, name: 'Elite Pro', image: 'https://welcarefitness.com/image/cache/catalog/EN002A-1000x1000.jpg', link: '/pin-loaded/elite-pro' },
  { id: 5, name: 'Maxpro', image: 'https://www.maxprofitness.in/cdn/shop/files/MP1823_2048x2048.jpg?v=1704698527', link: '/pin-loaded/maxpro' }
];

const PinLoaded = () => {
  return (
    <>
      <Helmet>
        <title>Pin Loaded Equipment - VEDANT FITNESS Fitness</title>
        <meta name="description" content="Premium pin-loaded strength equipment for commercial gyms" />
      </Helmet>
      <div className="container" style={{ padding: '40px 20px' }}>
        <div className="header" style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h1 style={{ fontSize: '2.8rem', color: '#333', marginBottom: '15px' }}>Pin Loaded</h1>
        </div>
        <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '40px' }}>
          {pinLoadedBrands.map((brand) => (
            <div key={brand.id} className="product-card" style={{ background: 'white', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.08)', transition: 'all 0.4s ease', position: 'relative' }}>
              <div className="product-badge" style={{ position: 'absolute', top: '20px', right: '20px', background: '#ff6b6b', color: 'white', padding: '5px 12px', borderRadius: '20px', fontSize: '0.8rem' }}>Bestseller</div>
              <div className="image-container" style={{ height: '300px', overflow: 'hidden', position: 'relative' }}>
                <img src={brand.image} alt={brand.name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '20px', transition: 'transform 0.5s' }} />
                <div className="overlay" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.3s' }}>
                  <Link to={brand.link} className="quick-view" style={{ color: 'white', textDecoration: 'none', padding: '12px 25px', background: 'white', color: '#333', borderRadius: '30px', fontWeight: 600 }}>Quick View</Link>
                </div>
              </div>
              <div className="product-info" style={{ padding: '25px', textAlign: 'center' }}>
                <h3 className="product-name" style={{ fontSize: '1.4rem', color: '#333', marginBottom: '12px' }}>{brand.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .product-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
        .product-card:hover .overlay {
          opacity: 1;
        }
        .product-card:hover .product-image {
          transform: scale(1.1);
        }
      `}</style>
    </>
  );
};

export default PinLoaded;