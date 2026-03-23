import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ProductGrid from '../components/products/ProductGrid';
import { getProductsByCategory } from '../services/productService';

const HomeTreadmills = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProductsByCategory('HomeTreadmill');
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
        <title>Home Treadmills - VEDANT FITNESS Fitness</title>
        <meta name="description" content="Premium home treadmills for your home gym setup" />
      </Helmet>
      <ProductGrid
        products={products}
        title="Premium Home Treadmills"
        subtitle="Experience professional-grade running performance in the comfort of your home with our premium treadmill collection"
      />
    </>
  );
};

export default HomeTreadmills;