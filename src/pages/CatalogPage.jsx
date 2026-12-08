import { Alert, Box, Button, CircularProgress, Snackbar, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { useShop } from '../hooks/useShop';
import { getCartCount } from '../utils/cartUtils';
import { getPreparedProducts } from '../utils/productUtils';

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [snackbarText, setSnackbarText] = useState('');
  const { cartItems, addToCart } = useShop();

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProducts = await getProducts({
          signal: controller.signal
        });

        setProducts(loadedProducts);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить курсы.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  function handleAddToCart(product) {
    addToCart(product);
    setSnackbarText(`Курс «${product.title}» добавлен в «Мои записи»`);
  }

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  return (
    <main className="app-main">
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" component="h2" gutterBottom>
            Курсы и занятия
          </Typography>
          <Typography>
            Найдено курсов: <strong>{visibleProducts.length}</strong>
          </Typography>
          <Typography>
            Мест в записях: <strong>{getCartCount(cartItems)}</strong>
          </Typography>
        </Box>

        <CatalogControls
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          sortType={sortType}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onSortChange={setSortType}
        />

        {isLoading && (
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            <CircularProgress size={28} />
            <Typography>Загрузка курсов...</Typography>
          </Stack>
        )}

        {!isLoading && error && (
          <Alert
            severity="error"
            action={
              <Button color="inherit" size="small" onClick={handleRetry}>
                Попробовать снова
              </Button>
            }
          >
            {error}
          </Alert>
        )}

        {!isLoading && !error && (
          <ProductList
            products={visibleProducts}
            onAddToCart={handleAddToCart}
          />
        )}
      </Stack>

      <Snackbar
        open={Boolean(snackbarText)}
        autoHideDuration={2500}
        onClose={() => setSnackbarText('')}
        message={snackbarText}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </main>
  );
}

export default CatalogPage;
