import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const ProductCard = ({ product, onQuickView, onGetQuote }) => {
  const mainImage = product.images && product.images.length > 0 ? product.images[0] : product.image_url || '/placeholder.jpg';

  const whatsappMessage = `*Enquiry for ${product.product_name}*%0A%0A
*Product Code:* ${product.product_code || 'N/A'}%0A
*Price:* ₹${product.price?.toLocaleString()}%0A%0A
*Please provide below details:*%0A
- Your Name%0A
- Contact Number%0A
- Delivery Address%0A
- Quantity Required%0A
- Any specific requirements%0A%0A
*Thank you!*`;

  return (
    <div className="product-card">
      <div className="product-badge">Best Seller</div>
      <div className="product-image" onClick={() => onQuickView(product)}>
        <img src={mainImage} alt={product.product_name} />
        <div className="quick-view">Quick View</div>
      </div>
      <div className="product-info">
        <span className="product-category">{product.categories || product.type || 'Fitness Equipment'}</span>
        <h3>{product.product_name}</h3>
        <div className="product-price">
          <span className="current-price">₹{product.price?.toLocaleString()}</span>
        </div>
        <div className="product-actions">
          <button className="get-quote-btn" onClick={() => onGetQuote(product)}>Get Quote</button>
          <div className="action-icons">
            <a href={`https://wa.me/919322687436?text=${whatsappMessage}`} className="whatsapp-btn" target="_blank" rel="noopener noreferrer" title="Contact on WhatsApp">
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;