import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ProductGrid from '../components/products/ProductGrid';
import { getProductsByCategory } from '../services/productService';

const Accessories = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProductsByCategory('Acceserioes');
      setProducts(data);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '100px' }}>Loading...</div>;
  }

  return (
    <>
      <Helmet>
        <title>Fitness Accessories - VEDANT FITNESSl Fitness</title>
        <meta name="description" content="Browse our wide selection of high-quality fitness equipment and accessories" />
      </Helmet>

      {/* Banner Section */}
      <section className="accessories-banner" style={{ position: 'relative', height: '70vh', minHeight: '500px', background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', color: 'white', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div className="container-fluid p-0" style={{ width: '100%' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, order: 2 }}>
              <div style={{ height: '100%', position: 'relative' }}>
                <img src="https://welcarefitness.com/image/pdf/accessories_banner.jpg" alt="Fitness Accessories" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} />
              </div>
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
              <div className="banner-content" style={{ padding: '2rem', position: 'relative', zIndex: 2 }}>
                <h2 className="banner-title" style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem' }}>Premium Fitness Accessories</h2>
                <p className="banner-subtitle" style={{ fontSize: '1.2rem', maxWidth: '600px', marginBottom: '2rem' }}>Browse our wide selection of high-quality fitness equipment and accessories</p>
                <button className="shop-now-btn" style={{ background: 'linear-gradient(to right, #ff8a00, #e52e71)', color: 'white', border: 'none', padding: '12px 30px', borderRadius: '50px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer' }}>Shop Now</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductGrid
        products={products}
        title="Premium Fitness Accessories"
        subtitle="Browse our wide selection of high-quality fitness equipment and accessories"
      />
    </>
  );
};

export default Accessories;