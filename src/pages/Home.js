import React from 'react';
import { Helmet } from 'react-helmet-async';
import HeroSlider from '../components/layout/HeroSlider';
import AboutSection from '../components/sections/AboutSection';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import StatsSection from '../components/sections/StatsSection';
import CategoriesSlider from '../components/layout/CategoriesSlider';
import Testimonials from '../components/sections/Testimonials';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>VEDANT FITNESS Fitness - Premium Fitness Equipment</title>
        <meta name="description" content="Discover high-quality gym equipment and home fitness solutions to transform your workout experience" />
        <meta name="keywords" content="treadmill, walker, running machine, fitness equipment shop, gym equipment for home" />
      </Helmet>
      <HeroSlider />
      <AboutSection />
      <WhyChooseUs />
      <StatsSection />
      <CategoriesSlider />
      <Testimonials />
    </>
  );
};

export default Home;