import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ProductGrid from '../components/products/ProductGrid';
import { getProductsByCategory } from '../services/productService';

const HomeEllipticals = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProductsByCategory('HomeElleptical');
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
        <title>Home Ellipticals - FlexDeal Fitness</title>
        <meta name="description" content="Premium home elliptical trainers for your home gym" />
      </Helmet>
      <ProductGrid
        products={products}
        title="Premium Home Ellipticals"
        subtitle="Browse our wide selection of high-quality elliptical trainers for your home gym"
      />
    </>
  );
};

export default HomeEllipticals;