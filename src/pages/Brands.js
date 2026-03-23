import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { brandsData } from '../data/brandsData';

const Brands = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [productsPerSlide, setProductsPerSlide] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 576) setProductsPerSlide(1);
      else if (window.innerWidth < 992) setProductsPerSlide(2);
      else setProductsPerSlide(3);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalSlides = Math.ceil(brandsData.length / productsPerSlide);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  return (
    <>
      <Helmet>
        <title>Our Brands - VEDANT FITNESS Fitness</title>
        <meta name="description" content="Discover premium fitness brands including Reebok, Welcare, Firm, and more at VEDANT FITNESS Fitness" />
      </Helmet>

      <div className="container" style={{ padding: '60px 20px' }}>
        <div className="header" style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h1 style={{ fontSize: '2.8rem', color: '#333', marginBottom: '15px' }}>Our Premium Brands</h1>
          <p style={{ color: '#666', fontSize: '1rem' }}>Discover our best-selling brands with exceptional quality</p>
        </div>

        <div className="slider-container" style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
          <div className="product-slider" style={{ position: 'relative', overflow: 'hidden' }}>
            <button onClick={prevSlide} style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: '40px', height: '40px', background: 'white', borderRadius: '50%', border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', cursor: 'pointer', zIndex: 10 }}>‹</button>
            <button onClick={nextSlide} style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', width: '40px', height: '40px', background: 'white', borderRadius: '50%', border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', cursor: 'pointer', zIndex: 10 }}>›</button>

            <div className="product-grid" style={{ display: 'flex', transition: 'transform 0.5s ease', transform: `translateX(-${currentIndex * 100}%)` }}>
              {brandsData.map((brand) => (
                <div key={brand.id} className="product-card" style={{ flex: `0 0 ${100 / productsPerSlide}%`, padding: '0 10px' }}>
                  <div className="product-badge" style={{ position: 'absolute', top: '10px', left: '10px', background: 'linear-gradient(45deg, #ff6b6b, #ff8e8e)', color: 'white', padding: '5px 10px', borderRadius: '20px', fontSize: '0.7rem' }}>Bestseller</div>
                  <div className="image-container" style={{ position: 'relative', width: '100%', height: '200px', overflow: 'hidden' }}>
                    <img src={brand.logo} alt={brand.name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '20px' }} />
                    <div className="overlay" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.3s' }}>
                      <Link to={brand.link} className="quick-view" style={{ color: 'white', textDecoration: 'none', padding: '10px 20px', background: 'linear-gradient(45deg, #4ecdc4, #88d8b0)', borderRadius: '30px' }}>Quick View</Link>
                    </div>
                  </div>
                  <div className="product-info" style={{ padding: '15px', textAlign: 'center' }}>
                    <h3 className="product-name" style={{ fontSize: '1.2rem', color: '#333' }}>{brand.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="slider-nav" style={{ display: 'flex', justifyContent: 'center', marginTop: '30px' }}>
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                style={{
                  width: '12px',
                  height: '12px',
                  background: idx === currentIndex ? '#4ecdc4' : '#ddd',
                  borderRadius: '50%',
                  margin: '0 5px',
                  border: 'none',
                  cursor: 'pointer'
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .product-card:hover .overlay {
          opacity: 1;
        }
        .product-card:hover .product-image {
          transform: scale(1.05);
        }
      `}</style>
    </>
  );
};

export default Brands;