import { Alert, Button, CircularProgress, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import ProductList from '../components/ProductList';
import { useShop } from '../hooks/useShop';

function FavoritesPage() {
  const { favoriteIds, addToCart } = useShop();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    getProducts({ signal: controller.signal })
      .then((loadedProducts) => {
        setProducts(loadedProducts);
        setIsLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить курсы.');
        setIsLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, []);

  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id));

  return (
    <main className="app-main">
      <Typography variant="h4" component="h2" gutterBottom>
        Избранное
      </Typography>

      {isLoading && <CircularProgress size={28} />}

      {!isLoading && error && <Alert severity="error">{error}</Alert>}

      {!isLoading && !error && favoriteProducts.length === 0 && (
        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
          <Typography>В избранном пока пусто. Нажмите на сердечко у курса в каталоге.</Typography>
          <Button component={Link} to="/catalog" variant="contained">
            Перейти к курсам
          </Button>
        </Stack>
      )}

      {!isLoading && !error && favoriteProducts.length > 0 && (
        <ProductList products={favoriteProducts} onAddToCart={addToCart} />
      )}
    </main>
  );
}

export default FavoritesPage;
