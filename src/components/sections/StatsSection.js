import React, { useEffect, useRef } from 'react';
import { FaUsers, FaStore, FaDumbbell, FaTrophy } from 'react-icons/fa';

const stats = [
  { icon: FaUsers, value: 20000, label: 'Satisfied Customers', suffix: '+' },
  { icon: FaStore, value: 15, label: 'Showrooms Nationwide', suffix: '' },
  { icon: FaDumbbell, value: 300000, label: 'Quality Products', suffix: '+' },
  { icon: FaTrophy, value: 12, label: 'Industry Awards', suffix: '' },
  { icon: FaTrophy, value: 60000, label: 'Gym Installation', suffix: '+' }
];

const StatsSection = () => {
  const countersRef = useRef([]);

  useEffect(() => {
    const animateNumbers = () => {
      countersRef.current.forEach((counter, index) => {
        if (!counter) return;
        const target = stats[index].value;
        let current = 0;
        const increment = target / 60;
        const updateCounter = () => {
          current += increment;
          if (current < target) {
            counter.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target.toLocaleString();
          }
        };
        updateCounter();
      });
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateNumbers();
        observer.disconnect();
      }
    }, { threshold: 0.5 });

    const section = document.querySelector('.stats-section');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section" style={{ padding: '60px 20px', background: '#fff', textAlign: 'center' }}>
      <div className="container">
        <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '20px', maxWidth: '1200px', margin: '0 auto' }}>
          {stats.map((stat, index) => (
            <div key={index} className="stat-item" style={{ background: '#f9f9f9', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', transition: 'transform 0.3s ease' }}>
              <div className="stat-icon-wrapper" style={{ width: '70px', height: '70px', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #3a7bd5, #00d2ff)', borderRadius: '50%', color: 'white', fontSize: '30px' }}>
                <stat.icon />
              </div>
              <div className="stat-content">
                <h3 className="count" ref={el => countersRef.current[index] = el} style={{ fontSize: '1.8rem', color: '#333', marginBottom: '5px', fontWeight: 'bold' }}>0{stat.suffix}</h3>
                <p style={{ fontSize: '1rem', color: '#555', margin: 0 }}>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;