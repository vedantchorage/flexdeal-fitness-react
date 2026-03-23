import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ProductGrid from '../components/products/ProductGrid';
import { getProductsByCategory } from '../services/productService';

const HomeExerciseBikes = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProductsByCategory('Bike_HomeFitness');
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
        <title>Home Exercise Bikes - FlexDeal Fitness</title>
        <meta name="description" content="Premium home exercise bikes for your home fitness journey" />
      </Helmet>
      <ProductGrid
        products={products}
        title="Premium Home Bike"
        subtitle="Explore our range of high-quality home exercise bikes for your fitness journey"
      />
    </>
  );
};

export default HomeExerciseBikes;