import ProductCard from "./ProductCard";

function ProductList({ products, onAddToCart, isWholesellerMode, onWholesellerAdd }) {
  return (
    <div className="product-list">
      <div className="product-list-header">
        <div>
          <h2>{isWholesellerMode ? "Wholeseller Catalog" : "Our Collection"}</h2>
          <p className="result-count">{products.length} premium products</p>
        </div>
        <div className="sort-group">
          <select className="sort-select">
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest</option>
            <option>Top Rated</option>
          </select>
        </div>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            isWholesellerMode={isWholesellerMode}
            onWholesellerAdd={onWholesellerAdd}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
