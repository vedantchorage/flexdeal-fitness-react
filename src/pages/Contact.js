import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaClock, FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import { submitContact } from '../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const success = await submitContact(formData);
    setIsSubmitting(false);
    if (success) {
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - VEDANT FITNESSl Fitness</title>
        <meta name="description" content="Get in touch with VEDANT FITNESSl Fitness for all your fitness equipment needs" />
      </Helmet>

      {/* Page Banner */}
      <section className="page-banner" style={{
        background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80) center/cover',
        padding: '80px 0',
        textAlign: 'center',
        color: 'white'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', marginBottom: '15px' }}>Contact Us</h1>
          <p style={{ fontSize: '1.2rem' }}>We'd love to hear from you</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content" style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '60px' }}>
            {/* Contact Info */}
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '20px', color: '#2c3e50', position: 'relative', paddingBottom: '10px' }}>Get In Touch</h2>
              <p style={{ marginBottom: '30px', color: '#7f8c8d' }}>Have questions about our products or need assistance with your order? Reach out to us through any of the following channels:</p>

              <div style={{ display: 'flex', marginBottom: '25px' }}>
                <FaMapMarkerAlt style={{ fontSize: '1.5rem', color: '#e74c3c', marginRight: '20px', marginTop: '5px' }} />
                <div>
                  <h3 style={{ marginBottom: '5px' }}>Address</h3>
                  <p>Chorage House,Old pune Highway Satara-415002</p>
                </div>
              </div>

              <div style={{ display: 'flex', marginBottom: '25px' }}>
                <FaEnvelope style={{ fontSize: '1.5rem', color: '#e74c3c', marginRight: '20px', marginTop: '5px' }} />
                <div>
                  <h3 style={{ marginBottom: '5px' }}>Email</h3>
                  <p>vedantchorage15@gmail.com</p>
                </div>
              </div>

              <div style={{ display: 'flex', marginBottom: '25px' }}>
                <FaPhone style={{ fontSize: '1.5rem', color: '#e74c3c', marginRight: '20px', marginTop: '5px' }} />
                <div>
                  <h3 style={{ marginBottom: '5px' }}>Phone</h3>
                  <p>+91 9322687436</p>
                </div>
              </div>

              <div style={{ display: 'flex', marginBottom: '25px' }}>
                <FaClock style={{ fontSize: '1.5rem', color: '#e74c3c', marginRight: '20px', marginTop: '5px' }} />
                <div>
                  <h3 style={{ marginBottom: '5px' }}>Working Hours</h3>
                  <p>Monday to Saturday: 11:00 AM to 8:30 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>

              <div>
                <h3 style={{ marginBottom: '15px' }}>Follow Us</h3>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <a href="https://www.facebook.com/share/18gjHapn3v/" target="_blank" rel="noopener noreferrer" style={{ width: '40px', height: '40px', background: '#2c3e50', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s' }}><FaFacebookF /></a>
                  <a href="https://www.instagram.com/___vedant___15?igsh=MTFpNzdsOHM2eWdtcg==" target="_blank" rel="noopener noreferrer" style={{ width: '40px', height: '40px', background: '#2c3e50', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s' }}><FaInstagram /></a>
                  
                  
                  <a href="https://wa.me/919322687436" target="_blank" rel="noopener noreferrer" style={{ width: '40px', height: '40px', background: '#25D366', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s' }}><FaWhatsapp /></a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div style={{ background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
              <h2 style={{ fontSize: '2rem', marginBottom: '20px', color: '#2c3e50', position: 'relative', paddingBottom: '10px' }}>Send Us a Message</h2>
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Your Name*</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required style={{ width: '100%', padding: '12px 15px', border: '1px solid #ddd', borderRadius: '4px' }} />
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Email Address*</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: '100%', padding: '12px 15px', border: '1px solid #ddd', borderRadius: '4px' }} />
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Phone Number*</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required style={{ width: '100%', padding: '12px 15px', border: '1px solid #ddd', borderRadius: '4px' }} />
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Subject</label>
                  <input type="text" name="subject" value={formData.subject} onChange={handleChange} style={{ width: '100%', padding: '12px 15px', border: '1px solid #ddd', borderRadius: '4px' }} />
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Your Message*</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} required style={{ width: '100%', padding: '12px 15px', border: '1px solid #ddd', borderRadius: '4px', minHeight: '150px' }} />
                </div>
                <button type="submit" disabled={isSubmitting} style={{ background: '#e74c3c', color: 'white', padding: '12px 25px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: 500 }}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                {submitSuccess && <p style={{ color: 'green', marginTop: '15px' }}>Message sent successfully!</p>}
              </form>
            </div>
          </div>

          {/* Map Section */}
          <div style={{ marginTop: '60px' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '30px', color: '#2c3e50', textAlign: 'center', position: 'relative', paddingBottom: '10px' }}>Our Location</h2>
            <div style={{ position: 'relative', overflow: 'hidden', paddingTop: '56.25%', borderRadius: '8px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>
              <iframe
                 src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1455.2331022820501!2d73.9824176621704!3d17.713553220449!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDQyJzQ5LjAiTiA3M8KwNTknMDEuNCJF!5e0!3m2!1sen!2sin!4v1774241973250!5m2!1sen!2sin"
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="VEDANT FITNESSl Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;