import React from 'react';
import './ProductSection.css';
import { motion } from 'framer-motion';

const products = [
  { id: 1, name: "Air Max Pulse", price: "$150", category: "New Arrivals", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800" },
  { id: 2, name: "ZoomX Invincible", price: "$180", category: "Best Sellers", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800" },
  { id: 3, name: "Dunk Low Retro", price: "$110", category: "Limited Edition", img: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=800" },
];

export default function ProductSection() {
  return (
    <section className="product-section">
      <h2 className="section-title">Trending <span className="neon-text">Now</span></h2>
      <div className="product-grid">
        {products.map((product, index) => (
          <motion.div 
            className="product-card glass-panel" 
            key={product.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ y: -10, boxShadow: "0 10px 30px rgba(0, 240, 255, 0.2)" }}
          >
            <div className="card-badge">{product.category}</div>
            <img src={product.img} alt={product.name} className="product-img" />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="price">{product.price}</p>
            </div>
            <button className="add-to-cart">Add to Cart</button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
