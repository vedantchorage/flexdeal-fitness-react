import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { getProduct } from '../services/productService';
import QuoteModal from '../components/products/QuoteModal';
import { FaWhatsapp } from 'react-icons/fa';

const ViewProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await getProduct(id);
      setProduct(data);
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  const openQuoteModal = () => setIsQuoteOpen(true);
  const closeQuoteModal = () => setIsQuoteOpen(false);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '100px' }}>Loading product details...</div>;
  }

  if (!product) {
    return <div style={{ textAlign: 'center', padding: '100px' }}>Product not found</div>;
  }

  const images = product.images || (product.image_url ? [product.image_url] : []);

  const whatsappMessage = `*Enquiry for ${product.product_name}*%0A%0A
*Product Code:* ${product.product_code || 'N/A'}%0A
*Price:* ₹${product.price?.toLocaleString()}%0A%0A
*Please provide below details:*%0A
- Your Name%0A
- Contact Number%0A
- Delivery Address%0A
- Quantity Required%0A
- Any specific requirements%0A%0A
*Thank you!*`;

  return (
    <>
      <Helmet>
        <title>{product.product_name} - VEDANT FITNESS Fitness</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div className="container" style={{ padding: '40px 20px' }}>
        {/* Breadcrumb */}
        <div className="breadcrumb" style={{ marginBottom: '30px' }}>
          <Link to="/" style={{ color: '#718096', textDecoration: 'none' }}>Home</Link>
          <span style={{ margin: '0 0.5rem', color: '#718096' }}>/</span>
          <Link to="/accessories" style={{ color: '#718096', textDecoration: 'none' }}>Products</Link>
          <span style={{ margin: '0 0.5rem', color: '#718096' }}>/</span>
          <span style={{ color: '#2d3748' }}>{product.product_name}</span>
        </div>

        {/* Product Detail */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          {/* Left Column - Images */}
          <div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`${product.product_name} ${idx + 1}`}
                    onClick={() => setSelectedImage(idx)}
                    style={{
                      width: '80px',
                      height: '80px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      border: selectedImage === idx ? '2px solid #2b6cb0' : '1px solid #e2e8f0'
                    }}
                  />
                ))}
              </div>
              <div style={{ flex: 1 }}>
                <img src={images[selectedImage] || '/placeholder.jpg'} alt={product.product_name} style={{ width: '100%', height: '500px', objectFit: 'cover', borderRadius: '12px' }} />
              </div>
            </div>
          </div>

          {/* Right Column - Info */}
          <div>
            <div className="product-category" style={{ color: '#2b6cb0', fontWeight: 600, marginBottom: '0.5rem' }}>
              {product.categories || product.type || 'Fitness Equipment'}
            </div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#2d3748' }}>{product.product_name}</h1>
            <div style={{ marginBottom: '1.5rem' }}>
              <span style={{ color: '#ed8936' }}>★★★★☆</span>
              <span style={{ color: '#718096', marginLeft: '0.5rem' }}>(24 Reviews)</span>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <span className="current-price" style={{ fontSize: '2rem', fontWeight: 700, color: '#2b6cb0' }}>₹{product.price?.toLocaleString()}</span>
            </div>
            <p style={{ marginBottom: '2rem', color: '#718096', lineHeight: '1.7' }}>{product.description}</p>

            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '0.8rem' }}>Key Features:</h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '0.8rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <span style={{ color: '#48bb78' }}>✓</span> <strong>Motor:</strong> {product.Motor || 'N/A'}
                </li>
                <li style={{ marginBottom: '0.8rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <span style={{ color: '#48bb78' }}>✓</span> <strong>Speed Range:</strong> {product.SpeedRange || 'N/A'}
                </li>
                <li style={{ marginBottom: '0.8rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <span style={{ color: '#48bb78' }}>✓</span> <strong>Max User Weight:</strong> {product.MaxUserWeight || 'N/A'}
                </li>
              </ul>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
              <button onClick={openQuoteModal} className="btn btn-primary" style={{ flex: 1 }}>
                Get Quote
              </button>
              <a href={`https://wa.me/919322687436?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '50px', height: '50px', borderRadius: '50%', background: '#25D366', color: 'white' }}>
                <FaWhatsapp />
              </a>
            </div>

            <div className="delivery-info" style={{ background: '#f7fafc', borderRadius: '12px', padding: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ color: '#48bb78' }}>🚚</span>
                <div><h4>Free Delivery</h4><p>Get free standard delivery on this item</p></div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ color: '#48bb78' }}>↩️</span>
                <div><h4>30-Day Returns</h4><p>Easy returns within 30 days of purchase</p></div>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <span style={{ color: '#48bb78' }}>🛡️</span>
                <div><h4>2-Year Warranty</h4><p>Manufacturer warranty on motor and parts</p></div>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications Tab */}
        <div style={{ marginTop: '4rem' }}>
          <h2 className="section-title" style={{ textAlign: 'left' }}>Specifications</h2>
          <table className="specifications-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              <tr style={{ background: '#f7fafc' }}><th style={{ padding: '1rem', textAlign: 'left', width: '30%' }}>Motor</th><td style={{ padding: '1rem' }}>{product.Motor || 'N/A'}</td></tr>
              <tr><th style={{ padding: '1rem', textAlign: 'left' }}>Speed Range</th><td style={{ padding: '1rem' }}>{product.SpeedRange || 'N/A'}</td></tr>
              <tr style={{ background: '#f7fafc' }}><th style={{ padding: '1rem', textAlign: 'left' }}>Walking Area</th><td style={{ padding: '1rem' }}>{product.WalkingArea || 'N/A'}</td></tr>
              <tr><th style={{ padding: '1rem', textAlign: 'left' }}>Display</th><td style={{ padding: '1rem' }}>{product.DisplayReading || 'N/A'}</td></tr>
              <tr style={{ background: '#f7fafc' }}><th style={{ padding: '1rem', textAlign: 'left' }}>Incline</th><td style={{ padding: '1rem' }}>{product.Incline || 'N/A'}</td></tr>
              <tr><th style={{ padding: '1rem', textAlign: 'left' }}>Programs</th><td style={{ padding: '1rem' }}>{product.Programs || 'N/A'}</td></tr>
              <tr style={{ background: '#f7fafc' }}><th style={{ padding: '1rem', textAlign: 'left' }}>Max User Weight</th><td style={{ padding: '1rem' }}>{product.MaxUserWeight || 'N/A'}</td></tr>
              <tr><th style={{ padding: '1rem', textAlign: 'left' }}>Features</th><td style={{ padding: '1rem' }}>{product.Features || 'N/A'}</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <QuoteModal isOpen={isQuoteOpen} onClose={closeQuoteModal} product={product} />
    </>
  );
};

export default ViewProduct;