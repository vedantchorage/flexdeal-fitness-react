import React, { useState } from 'react';
import Modal from 'react-modal';
import { FaWhatsapp } from 'react-icons/fa';

Modal.setAppElement('#root');

const ProductModal = ({ isOpen, onClose, product, onGetQuote }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) return null;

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
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      style={{
        overlay: {
          backgroundColor: 'rgba(0, 0, 0, 0.85)',
          zIndex: 1050,
          backdropFilter: 'blur(8px)'
        },
        content: {
          margin: '30px auto',
          background: 'white',
          padding: '30px',
          width: '95%',
          maxWidth: '1400px',
          minHeight: '90vh',
          borderRadius: '14px',
          position: 'relative',
          inset: 'auto'
        }
      }}
    >
      <button onClick={onClose} style={{ position: 'absolute', top: '15px', right: '25px', fontSize: '32px', background: 'none', border: 'none', cursor: 'pointer', color: '#666' }}>&times;</button>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', marginBottom: '35px' }}>
        {/* Left Column - Image Gallery */}
        <div style={{ flex: '1 1 500px', display: 'flex', gap: '15px' }}>
          <div style={{ width: '90px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`${product.product_name} ${idx + 1}`}
                  onClick={() => setSelectedImage(idx)}
                  style={{
                    width: '70px',
                    height: '70px',
                    objectFit: 'cover',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    border: selectedImage === idx ? '2px solid #007b00' : '2px solid transparent'
                  }}
                />
              ))}
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <img src={images[selectedImage] || '/placeholder.jpg'} alt={product.product_name} style={{ width: '100%', maxHeight: '500px', objectFit: 'contain', borderRadius: '10px' }} />
          </div>
        </div>

        {/* Right Column - Product Info */}
        <div style={{ flex: '1 1 450px' }}>
          <h2 style={{ fontSize: '28px', marginBottom: '15px', color: '#222' }}>{product.product_name}</h2>
          <div style={{ color: '#f5a623', marginBottom: '10px' }}>
            {'★'.repeat(4)}☆
          </div>
          <h4 style={{ color: '#008000', marginBottom: '20px', fontSize: '22px' }}>₹{product.price?.toLocaleString()}</h4>

          <div style={{ marginTop: '15px', fontSize: '14px', color: '#444' }}>
            <p><strong>Motor:</strong> <span>{product.Motor || 'N/A'}</span></p>
            <p><strong>Speed Range:</strong> <span>{product.SpeedRange || 'N/A'}</span></p>
            <p><strong>Walking Area:</strong> <span>{product.WalkingArea || 'N/A'}</span></p>
          </div>

          <div style={{ borderTop: '1px solid #ddd', paddingTop: '20px', marginTop: '20px', fontSize: '14px', color: '#444' }}>
            <h5 style={{ marginBottom: '15px', fontSize: '16px', color: '#222' }}>Full Specifications</h5>
            <p><strong>Display:</strong> <span>{product.DisplayReading || 'N/A'}</span></p>
            <p><strong>Incline:</strong> <span>{product.Incline || 'N/A'}</span></p>
            <p><strong>Programs:</strong> <span>{product.Programs || 'N/A'}</span></p>
            <p><strong>Max User Weight:</strong> <span>{product.MaxUserWeight || 'N/A'}</span></p>
            <p><strong>Features:</strong> <span>{product.Features || 'N/A'}</span></p>
          </div>

          <div style={{ marginTop: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button onClick={() => onGetQuote(product)} style={{ padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
              Get Quote
            </button>
            <a href={`https://wa.me/919322687436?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer" style={{ padding: '10px 20px', background: '#25D366', color: 'white', border: 'none', borderRadius: '5px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <FaWhatsapp /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Description */}
      <div style={{ marginTop: '10px' }}>
        <p style={{ fontSize: '14px', color: '#555', lineHeight: '1.5' }}>{product.description}</p>
      </div>
    </Modal>
  );
};

export default ProductModal;