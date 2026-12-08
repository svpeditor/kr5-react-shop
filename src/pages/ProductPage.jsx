import { Alert, Box, Button, Chip, CircularProgress, Paper, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import FavoriteButton from '../components/FavoriteButton';
import { useShop } from '../hooks/useShop';
import { getCategoryTitle } from '../utils/productUtils';

function ProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const { cartItems, addToCart } = useShop();

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProduct = await getProductById(productId, {
          signal: controller.signal
        });

        setProduct(loadedProduct);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить курс.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [productId, reloadKey]);

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  if (isLoading) {
    return (
      <main className="app-main">
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <CircularProgress size={28} />
          <Typography>Загрузка курса...</Typography>
        </Stack>
      </main>
    );
  }

  if (error) {
    return (
      <main className="app-main">
        <Typography variant="h5" component="h2" gutterBottom>
          Не удалось загрузить курс
        </Typography>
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
      </main>
    );
  }

  if (!product) {
    return (
      <main className="app-main">
        <Paper variant="outlined" sx={{ p: 3 }}>
          <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
            <Typography variant="h5" component="h2">
              Товар не найден
            </Typography>
            <Typography>
              Такого курса нет. Проверьте адрес страницы или вернитесь в каталог.
            </Typography>
            <Button component={Link} to="/catalog" variant="contained">
              Вернуться в каталог
            </Button>
          </Stack>
        </Paper>
      </main>
    );
  }

  const isInCart = cartItems.some((item) => item.id === product.id);

  return (
    <main className="app-main">
      <Button component={Link} to="/catalog" sx={{ mb: 2 }}>
        ← Назад в каталог
      </Button>

      <Paper
        component="article"
        variant="outlined"
        sx={{
          p: { xs: 2, md: 3 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 3
        }}
      >
        {product.image && (
          <Box
            component="img"
            src={product.image}
            alt={product.title}
            sx={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 1 }}
          />
        )}

        <Stack spacing={1.5} sx={{ alignItems: 'flex-start' }}>
          <Typography variant="h4" component="h2">
            {product.title}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Chip label={getCategoryTitle(product.category)} />
            <Chip
              label={product.isAvailable ? 'Есть места' : 'Набор закрыт'}
              color={product.isAvailable ? 'success' : 'default'}
              variant="outlined"
            />
            <FavoriteButton product={product} />
          </Stack>
          <Typography>{product.description}</Typography>
          <Typography variant="h6">
            {product.price.toLocaleString('ru-RU')} руб.
          </Typography>
          <Typography>
            <strong>Рейтинг:</strong> {product.rating}
          </Typography>
          <Typography>
            <strong>Длительность:</strong> {product.duration}
          </Typography>
          <Typography>
            <strong>Группа:</strong> {product.group}
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              variant="contained"
              disabled={!product.isAvailable}
              onClick={() => addToCart(product)}
            >
              {product.isAvailable ? 'Записаться' : 'Набор закрыт'}
            </Button>
            <Button component={Link} to="/order" variant="outlined">
              Оставить заявку
            </Button>
          </Stack>
          {isInCart && (
            <Alert severity="success">
              Курс в «Мои записи». <Link to="/cart">Перейти к записям</Link>
            </Alert>
          )}
        </Stack>
      </Paper>
    </main>
  );
}

export default ProductPage;
