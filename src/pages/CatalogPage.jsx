import { Alert, Box, Button, Pagination, Snackbar, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import ProductListSkeleton from '../components/ProductListSkeleton';
import { useShop } from '../hooks/useShop';
import { getCartCount } from '../utils/cartUtils';
import {
  getPage,
  getPreparedProducts,
  isKnownCategory,
  isKnownSortType
} from '../utils/productUtils';

const PAGE_SIZE = 6;

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  // поиск, категория, сортировка и страница хранятся в адресе: /catalog?category=kids&page=2
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || 'all';
  const selectedCategory = isKnownCategory(categoryParam) ? categoryParam : 'all';
  const sortParam = searchParams.get('sort') || 'default';
  const sortType = isKnownSortType(sortParam) ? sortParam : 'default';
  const pageParam = Number(searchParams.get('page')) || 1;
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
  const { page, pageCount, items: pageProducts } = getPage(visibleProducts, pageParam, PAGE_SIZE);
  const firstNumber = visibleProducts.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const lastNumber = (page - 1) * PAGE_SIZE + pageProducts.length;

  function updateParam(name, value, defaultValue) {
    setSearchParams(
      (prevParams) => {
        const nextParams = new URLSearchParams(prevParams);

        if (value === defaultValue || value === '') {
          nextParams.delete(name);
        } else {
          nextParams.set(name, value);
        }

        // при смене фильтра возвращаемся на первую страницу
        if (name !== 'page') {
          nextParams.delete('page');
        }

        return nextParams;
      },
      { replace: name === 'q' }
    );
  }

  function handlePageChange(event, nextPage) {
    updateParam('page', String(nextPage), '1');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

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
            {visibleProducts.length > PAGE_SIZE && (
              <>
                , показаны {firstNumber}-{lastNumber}
              </>
            )}
          </Typography>
          <Typography>
            Мест в записях: <strong>{getCartCount(cartItems)}</strong>
          </Typography>
        </Box>

        <CatalogControls
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          sortType={sortType}
          onSearchChange={(value) => updateParam('q', value, '')}
          onCategoryChange={(value) => updateParam('category', value, 'all')}
          onSortChange={(value) => updateParam('sort', value, 'default')}
        />

        {isLoading && <ProductListSkeleton />}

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
            products={pageProducts}
            onAddToCart={handleAddToCart}
          />
        )}

        {!isLoading && !error && pageCount > 1 && (
          <Pagination
            count={pageCount}
            page={page}
            onChange={handlePageChange}
            color="primary"
            sx={{ alignSelf: 'center' }}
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
