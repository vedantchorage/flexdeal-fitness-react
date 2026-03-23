import React from 'react';

const AboutSection = () => {
  return (
    <section className="about-section" style={{ padding: '60px 20px' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
          <div className="about-image" style={{ position: 'relative', flex: 1, maxWidth: '500px' }}>
            <img src="https://runnerslab.com/wp-content/uploads/2022/08/how_to_run_on_a_treadmill.jpg" alt="FlexDeal Fitness Team" style={{ width: '100%', height: 'auto', borderRadius: '12px' }} />
            <div className="about-badge" style={{ position: 'absolute', bottom: '20px', left: '20px', background: '#1a2a6c', color: '#fff', padding: '10px 16px', borderRadius: '8px' }}>
              <span style={{ display: 'block', fontSize: '1.2rem', fontWeight: 'bold' }}>10+ Years</span>
              <small>In Business</small>
            </div>
          </div>
          <div className="about-content" style={{ flex: 1, maxWidth: '600px' }}>
            <h2 className="section-title" style={{ fontSize: '2.2rem', color: '#1a2a6c', marginBottom: '10px', textAlign: 'left' }}>About FlexDeal Fitness</h2>
            <p className="about-subtitle" style={{ fontSize: '1.2rem', marginBottom: '20px', color: '#fdbb2d' }}>Challenge yourself today</p>
            <div className="about-text">
              <p style={{ marginBottom: '16px', lineHeight: '1.6' }}>FlexDeal was designed in world class standards. We deliver the best in class strength and cardio equipment, Our Equipments are very uniquely designed that suits for every user type. And we stand behind our highest quality construction with the very best warranty coverage in the industry. You know how want to exercise better than anyone.</p>
              <p style={{ marginBottom: '16px', lineHeight: '1.6' }}>Making sure that you have the right number of high quality cardio, selectorized, and free weight equipment to handle all your needs with no waiting can make a big difference in how happy you are.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;