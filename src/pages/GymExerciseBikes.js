import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ProductGrid from '../components/products/ProductGrid';
import { getProductsByCategory } from '../services/productService';

const GymExerciseBikes = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProductsByCategory('Bike_Gym');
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
        <title>Gym Exercise Bikes - VEDANT FITNESS Fitness</title>
        <meta name="description" content="Commercial-grade exercise bikes for professional gyms and fitness centers" />
      </Helmet>
      <ProductGrid
        products={products}
        title="Gym Exercise Bikes"
        subtitle="Premium commercial-grade exercise bikes for professional gyms and fitness centers"
      />
    </>
  );
};

export default GymExerciseBikes;