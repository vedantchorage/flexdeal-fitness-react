import React from 'react';
import { Helmet } from 'react-helmet-async';
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from 'react-icons/fa';

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us - VEDANT FITNESSl Fitness</title>
        <meta name="description" content="Learn about VEDANT FITNESSl Fitness - premium fitness equipment provider" />
      </Helmet>

      {/* Hero Section */}
      <section className="hero" style={{
        position: 'relative',
        height: '100vh',
        minHeight: '600px',
        background: 'linear-gradient(135deg, rgba(0,0,0,0.85), rgba(0,0,0,0.5))',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        marginTop: '-70px',
        paddingTop: '70px',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80) no-repeat center center/cover',
          zIndex: -1
        }}></div>
        <div className="hero-content" style={{ maxWidth: '1200px', padding: '0 20px', position: 'relative', zIndex: 2 }}>
          <h1 style={{ fontSize: '4rem', marginBottom: '20px', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>About Us</h1>
          <p style={{ fontSize: '1.5rem', marginBottom: '30px' }}>Discover high-quality gym equipment and home fitness solutions to transform your workout experience</p>
          <a href="/brands" className="btn btn-primary">Explore Products</a>
        </div>
      </section>

      {/* About Content */}
      <section className="about-content" style={{ padding: '80px 20px', background: '#f9f9f9' }}>
        <div className="container">
          <div className="about-section" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '40px', marginBottom: '60px' }}>
            <div className="about-text" style={{ flex: 1 }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#1a2a6c' }}>Our Promise</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#555' }}>Sustainability is at the forefront of everything we do. We create durable, longlasting products made with high quality fabrics and materials that'll hold up for any activity.</p>
            </div>
            <div className="about-image" style={{ flex: 1, textAlign: 'center' }}>
              <img src="https://www.maxprofitness.in/cdn/shop/files/mission_large.png?v=1680948983" alt="Our Story" style={{ maxWidth: '100%', borderRadius: '12px' }} />
            </div>
          </div>

          <div className="about-section reverse" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '40px', marginBottom: '60px', flexDirection: 'row-reverse' }}>
            <div className="about-text" style={{ flex: 1 }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#1a2a6c' }}>Challenge yourself today</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#555', marginBottom: '15px' }}>VEDANT FITNESSL was designed in world class standards. We deliver the best in class strength and cardio equipment, Our Equipments are very uniquely designed that suits for every user type. And we stand behind our highest quality construction with the very best warranty coverage in the industry.</p>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#555' }}>Making sure that you have the right number of high quality cardio, selectorized, and free weight equipment to handle all your needs with no waiting can make a big difference in how happy you are.</p>
            </div>
            <div className="about-image" style={{ flex: 1, textAlign: 'center' }}>
              <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Our Mission" style={{ maxWidth: '100%', borderRadius: '12px' }} />
            </div>
          </div>

          <div className="about-section" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '40px', marginBottom: '60px' }}>
            <div className="about-text" style={{ flex: 1 }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#1a2a6c' }}>Life Changing Workouts</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#555' }}>We combine technology, content and best-in-class instructors to empower our Maxpro community through fitness. Our library of immersive on-demand classes is designed to get you addicted to fitness.</p>
            </div>
            <div className="about-image" style={{ flex: 1, textAlign: 'center' }}>
              <img src="https://www.maxprofitness.in/cdn/shop/files/vision_large.png?v=1681117273" alt="Our Story" style={{ maxWidth: '100%', borderRadius: '12px' }} />
            </div>
          </div>

          {/* Social Links */}
          <div className="marketplace-banner" style={{ textAlign: 'center', padding: '25px', background: 'linear-gradient(135deg, #f8f8f8, #ffffff)', borderRadius: '12px', margin: '25px auto', maxWidth: '600px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <h3 style={{ fontSize: '24px', margin: '0 0 5px 0', color: '#333' }}>Find Us On</h3>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>Connect with us on social media!</p>
            <div className="platform-icons" style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <a href="https://www.instagram.com/VEDANT FITNESSl_fitness/" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', width: '120px' }}>
                <img src="https://img.icons8.com/fluency/96/instagram-new.png" alt="Instagram" style={{ width: '60px', height: '60px', marginBottom: '8px' }} />
                <span style={{ fontSize: '14px', color: '#333' }}>Instagram</span>
              </a>
              <a href="https://www.facebook.com/profile.php?id=61578329596038&sk=about" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', width: '120px' }}>
                <img src="https://img.icons8.com/fluency/96/facebook.png" alt="Facebook" style={{ width: '60px', height: '60px', marginBottom: '8px' }} />
                <span style={{ fontSize: '14px', color: '#333' }}>Facebook</span>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', width: '120px' }}>
                <img src="https://img.icons8.com/fluency/96/twitter.png" alt="Twitter" style={{ width: '60px', height: '60px', marginBottom: '8px' }} />
                <span style={{ fontSize: '14px', color: '#333' }}>Twitter</span>
              </a>
              <a href="https://youtube.com/@VEDANT FITNESSlfitness?si=zRc_VhNylrBo-BK7" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', width: '120px' }}>
                <img src="https://img.icons8.com/fluency/96/youtube-play.png" alt="YouTube" style={{ width: '60px', height: '60px', marginBottom: '8px' }} />
                <span style={{ fontSize: '14px', color: '#333' }}>YouTube</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;