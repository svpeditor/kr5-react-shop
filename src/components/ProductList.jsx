import ProductCard from './ProductCard';

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <p className="products-empty">
        По выбранным условиям курсы не найдены.
      </p>
    );
  }

  return (
    <section className="products-section" aria-labelledby="products-title">
      <h2 id="products-title" className="visually-hidden">Список курсов</h2>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
