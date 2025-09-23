import React, { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onEdit, onDelete }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleEdit = () => {
    onEdit(product);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      onDelete(product.id);
    }
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const getPlaceholderImage = () => {
    // Generate a placeholder based on product name
    const productName = product.name.toLowerCase();
    if (productName.includes('phone') || productName.includes('iphone')) {
      return 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500';
    } else if (productName.includes('headphone') || productName.includes('earphone')) {
      return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500';
    } else if (productName.includes('watch') || productName.includes('fitness')) {
      return 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500';
    } else if (productName.includes('keyboard') || productName.includes('gaming')) {
      return 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500';
    } else if (productName.includes('cable') || productName.includes('charging')) {
      return 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500';
    } else if (productName.includes('mouse') || productName.includes('pad')) {
      return 'https://images.unsplash.com/photo-1527864550417-7f91c4da76f3?w=500';
    } else if (productName.includes('power') || productName.includes('bank')) {
      return 'https://images.unsplash.com/photo-1609592807909-3c0a58b3e7aa?w=500';
    } else if (productName.includes('speaker') || productName.includes('bluetooth')) {
      return 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500';
    }
    return 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=500';
  };

  return (
    <div className="product-card">
      <div className="product-image">
        {imageLoading && (
          <div className="image-loading">
            <div className="loading-spinner"></div>
          </div>
        )}
        <img 
          src={imageError ? getPlaceholderImage() : (product.image || getPlaceholderImage())} 
          alt={product.name}
          onError={handleImageError}
          onLoad={handleImageLoad}
          style={{ display: imageLoading ? 'none' : 'block' }}
        />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-details">
          <div className="product-price">
            <span className="price-label">Price:</span>
            <span className="price-value">${product.price}</span>
          </div>
          <div className="product-quantity">
            <span className="quantity-label">Quantity:</span>
            <span className="quantity-value">{product.quantity}</span>
          </div>
        </div>
        <div className="product-actions">
          <button 
            className="btn btn-edit" 
            onClick={handleEdit}
            title="Edit Product"
          >
            ✏️ Edit
          </button>
          <button 
            className="btn btn-delete" 
            onClick={handleDelete}
            title="Delete Product"
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
