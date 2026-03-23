import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ProductGrid from '../components/products/ProductGrid';
import { getProductsByCategory } from '../services/productService';

const Strength = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProductsByCategory('StrengthAndBenches');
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
        <title>Strength and Benches - VEDANT FITNESS Fitness</title>
        <meta name="description" content="Premium strength equipment and benches for your home gym" />
      </Helmet>
      <ProductGrid
        products={products}
        title="Strength and Bikes"
        subtitle="Build muscle and strength with our premium strength equipment"
      />
    </>
  );
};

export default Strength;