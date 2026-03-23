import React, { useState } from 'react';
import ProductCard from '../common/ProductCard';
import ProductModal from './ProductModal';
import QuoteModal from './QuoteModal';

const ProductGrid = ({ products, title, subtitle }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState(null);

  const handleQuickView = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleGetQuote = (product) => {
    setQuoteProduct(product);
    setIsQuoteOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const closeQuote = () => {
    setIsQuoteOpen(false);
    setQuoteProduct(null);
  };

  return (
    <>
      <section className="product-section">
        <div className="section-header">
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <div className="products-container">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={handleQuickView}
              onGetQuote={handleGetQuote}
            />
          ))}
        </div>
      </section>

      <ProductModal
        isOpen={isModalOpen}
        onClose={closeModal}
        product={selectedProduct}
        onGetQuote={handleGetQuote}
      />

      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={closeQuote}
        product={quoteProduct}
      />
    </>
  );
};

export default ProductGrid;