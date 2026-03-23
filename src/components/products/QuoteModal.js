import React, { useState } from 'react';
import Modal from 'react-modal';
import { submitQuote } from '../../services/api';

Modal.setAppElement('#root');

const QuoteModal = ({ isOpen, onClose, product }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const quoteData = {
      productName: product.product_name,
      productPrice: `₹${product.price?.toLocaleString()}`,
      productImage: product.images?.[0] || product.image_url,
      ...formData
    };

    const success = await submitQuote(quoteData);
    setIsSubmitting(false);

    if (success) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        onClose();
        setFormData({ name: '', phone: '', city: '', message: '' });
      }, 3000);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      style={{
        overlay: { backgroundColor: 'rgba(0, 0, 0, 0.8)', zIndex: 9999 },
        content: {
          margin: '5% auto',
          background: '#fefefe',
          padding: '30px',
          borderRadius: '10px',
          width: '90%',
          maxWidth: '600px',
          position: 'relative',
          inset: 'auto'
        }
      }}
    >
      <button onClick={onClose} style={{ position: 'absolute', top: '15px', right: '25px', fontSize: '28px', background: 'none', border: 'none', cursor: 'pointer', color: '#aaa' }}>&times;</button>

      {!isSubmitted ? (
        <form onSubmit={handleSubmit}>
          <h3 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#2c3e50' }}>Request a Quote</h3>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Full Name*</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '6px' }} />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Phone Number*</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '6px' }} />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>City*</label>
            <input type="text" name="city" value={formData.city} onChange={handleChange} required style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '6px' }} />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Additional Information</label>
            <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Any specific requirements or questions..." style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '6px', height: '120px', resize: 'vertical' }} />
          </div>

          <button type="submit" disabled={isSubmitting} style={{ background: '#0943a1', color: 'white', border: 'none', padding: '12px 20px', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem', fontWeight: 600, width: '100%' }}>
            {isSubmitting ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>
      ) : (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <i className="fas fa-check-circle" style={{ fontSize: '36px', color: 'green' }}></i>
          <h3 style={{ color: '#2ecc71', marginBottom: '1rem' }}>Thank You!</h3>
          <p>Your quote request has been submitted successfully.</p>
          <p>We'll contact you shortly with more details.</p>
        </div>
      )}
    </Modal>
  );
};

export default QuoteModal;