function ProductCard({ product }) {
  const discountedPrice =
    product.price -
    (product.price * product.discountPercentage) / 100;

  return (
    <div className="card">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="card-img"
      />

      <h3>{product.title}</h3>

      <p className="price">${product.price}</p>

      <p className="discounted">
        ${discountedPrice.toFixed(2)}
      </p>

      <p className="discount">
        {product.discountPercentage}% OFF
      </p>

      <p className="rating">⭐ {product.rating}</p>
    </div>
  );
}

export default ProductCard;