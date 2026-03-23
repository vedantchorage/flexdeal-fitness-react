import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Brands from './pages/Brands';
import Accessories from './pages/Accessories';
import GymFitness from './pages/GymFitness';
import HomeFitness from './pages/HomeFitness';
import GymTreadmills from './pages/GymTreadmills';
import GymEllipticals from './pages/GymEllipticals';
import GymExerciseBikes from './pages/GymExerciseBikes';
import HomeTreadmills from './pages/HomeTreadmills';
import HomeEllipticals from './pages/HomeEllipticals';
import HomeExerciseBikes from './pages/HomeExerciseBikes';
import Strength from './pages/Strength';
import Rowers from './pages/Rowers';
import StairClimbers from './pages/StairClimbers';
import PinLoaded from './pages/PinLoaded';
import PlateLoaded from './pages/PlateLoaded';
import Benches from './pages/Benches';
import Wellness from './pages/Wellness';
import ViewProduct from './pages/ViewProduct';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="brands" element={<Brands />} />
        <Route path="accessories" element={<Accessories />} />
        <Route path="gym-fitness" element={<GymFitness />} />
        <Route path="home-fitness" element={<HomeFitness />} />
        <Route path="gym-treadmills" element={<GymTreadmills />} />
        <Route path="gym-ellipticals" element={<GymEllipticals />} />
        <Route path="gym-exercise-bikes" element={<GymExerciseBikes />} />
        <Route path="home-treadmills" element={<HomeTreadmills />} />
        <Route path="home-ellipticals" element={<HomeEllipticals />} />
        <Route path="home-exercise-bikes" element={<HomeExerciseBikes />} />
        <Route path="strength" element={<Strength />} />
        <Route path="rowers" element={<Rowers />} />
        <Route path="stair-climbers" element={<StairClimbers />} />
        <Route path="pin-loaded" element={<PinLoaded />} />
        <Route path="plate-loaded" element={<PlateLoaded />} />
        <Route path="benches" element={<Benches />} />
        <Route path="wellness" element={<Wellness />} />
        <Route path="product/:id" element={<ViewProduct />} />
      </Route>
    </Routes>
  );
}

export default App;