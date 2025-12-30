function ProductList({ products, onSelectProduct }) {
  console.log("ProductList rendered");

  return (
    <div>
      <h3>Product List</h3>
      {products.map((product) => (
        <div key={product.id}>
          <span>
            {product.name} - ₹{product.price}
          </span>
          <button
            onClick={() => onSelectProduct(product)}
            style={{ marginLeft: "10px" }}
          >
            Select
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
