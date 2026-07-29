function ProductCard({ product, onAddToCart, isWholesellerMode, onWholesellerAdd }) {
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={`star ${i <= Math.floor(rating) ? "filled" : ""}`}>
          &#9733;
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} className="product-image" />
        {product.badge && (
          <span className={`product-badge ${product.badge.toLowerCase()}`}>
            {product.badge}
          </span>
        )}
        <button className="quick-add" onClick={() => onAddToCart(product)}>
          Quick Add +
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-rating">
          <div className="stars">{renderStars(product.rating)}</div>
          <span className="review-count">{product.reviews.toLocaleString()} reviews</span>
        </div>
        <div className="product-bottom">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <div className="product-actions">
            {isWholesellerMode && (
              <button
                className="add-btn wholeseller-add-btn"
                onClick={() => onWholesellerAdd(product)}
                title="Add to wholeseller cart"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
                </svg>
              </button>
            )}
            <button className="add-btn" onClick={() => onAddToCart(product)}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
