import { Alert, Box } from '@mui/material';
import ProductCard from './ProductCard';

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <Alert severity="info">
        По выбранным условиям курсы не найдены.
      </Alert>
    );
  }

  return (
    <Box
      component="section"
      aria-label="Список курсов"
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: 3
      }}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </Box>
  );
}

export default ProductList;
