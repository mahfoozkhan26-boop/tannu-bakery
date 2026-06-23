import React, { useState } from 'react';
import './ProductDetails.css';
import { motion } from 'framer-motion';

export default function ProductDetails() {
  const [activeSize, setActiveSize] = useState('10');
  const [activeColor, setActiveColor] = useState('#ff2a5f');

  const sizes = ['8', '8.5', '9', '9.5', '10', '10.5', '11', '12'];
  const colors = ['#ff2a5f', '#00f0ff', '#ffffff', '#050505'];

  return (
    <section className="product-details">
      <div className="details-container glass-panel">
        <div className="details-info">
          <div className="breadcrumbs">Shoes / Running / Air Max</div>
          <h2>Air Max 3D <span className="neon-text">Custom</span></h2>
          <p className="price-large">$220</p>
          <p className="desc">
            Experience the next generation of Air technology. Featuring responsive cushioning and a sleek, futuristic design engineered for performance and streetwear.
          </p>

          <div className="selector-group">
            <h4>Select Color</h4>
            <div className="color-options">
              {colors.map(color => (
                <div 
                  key={color} 
                  className={`color-circle ${activeColor === color ? 'active' : ''}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setActiveColor(color)}
                />
              ))}
            </div>
          </div>

          <div className="selector-group">
            <h4>Select Size</h4>
            <div className="size-options">
              {sizes.map(size => (
                <button 
                  key={size}
                  className={`size-btn ${activeSize === size ? 'active' : ''}`}
                  onClick={() => setActiveSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button className="cta-button full-width">Add to Bag</button>
        </div>
      </div>
    </section>
  );
}
