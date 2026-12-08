import DeleteIcon from '@mui/icons-material/Delete';
import {
  Alert,
  Box,
  Button,
  Divider,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../hooks/useShop';
import {
  checkPromoCode,
  formatPrice,
  getCartCount,
  getCartTotal,
  getDiscount
} from '../utils/cartUtils';

function CartPage() {
  const { cartItems, changeQuantity, removeFromCart, clearCart } = useShop();
  const [promoInput, setPromoInput] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [promoMessage, setPromoMessage] = useState(null);

  const total = getCartTotal(cartItems);
  const discount = getDiscount(total, promoCode);
  const finalTotal = total - discount;

  function handleApplyPromo(event) {
    event.preventDefault();
    const result = checkPromoCode(promoInput, total);

    setPromoMessage(result);
    setPromoCode(result.isValid ? promoInput.trim().toUpperCase() : '');
  }

  if (cartItems.length === 0) {
    return (
      <main className="app-main">
        <Paper variant="outlined" sx={{ p: 3 }}>
          <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
            <Typography variant="h5" component="h2">
              Мои записи
            </Typography>
            <Typography>Вы пока не записались ни на один курс.</Typography>
            <Button component={Link} to="/catalog" variant="contained">
              Выбрать курс
            </Button>
          </Stack>
        </Paper>
      </main>
    );
  }

  return (
    <main className="app-main">
      <Typography variant="h4" component="h2" gutterBottom>
        Мои записи
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
          gap: 3,
          alignItems: 'start'
        }}
      >
        <Stack spacing={2}>
          {cartItems.map((item) => (
            <Paper
              key={item.id}
              variant="outlined"
              sx={{ p: 2, display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}
            >
              <Box
                component="img"
                src={item.image}
                alt={item.title}
                sx={{ width: 96, height: 72, objectFit: 'cover', borderRadius: 1 }}
              />

              <Box sx={{ flexGrow: 1, minWidth: 160 }}>
                <Typography
                  component={Link}
                  to={`/catalog/${item.id}`}
                  sx={{ fontWeight: 600, color: 'inherit' }}
                >
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {formatPrice(item.price)} за одного человека
                </Typography>
              </Box>

              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <Button
                  variant="outlined"
                  size="small"
                  aria-label="Уменьшить количество мест"
                  disabled={item.quantity === 1}
                  onClick={() => changeQuantity(item.id, -1)}
                  sx={{ minWidth: 36 }}
                >
                  -
                </Button>
                <Typography aria-label="Количество мест">{item.quantity}</Typography>
                <Button
                  variant="outlined"
                  size="small"
                  aria-label="Увеличить количество мест"
                  disabled={item.quantity === 10}
                  onClick={() => changeQuantity(item.id, 1)}
                  sx={{ minWidth: 36 }}
                >
                  +
                </Button>
              </Stack>

              <Typography sx={{ fontWeight: 700, minWidth: 110, textAlign: 'right' }}>
                {formatPrice(item.price * item.quantity)}
              </Typography>

              <IconButton aria-label={`Удалить ${item.title}`} onClick={() => removeFromCart(item.id)}>
                <DeleteIcon />
              </IconButton>
            </Paper>
          ))}

          <Button variant="text" color="error" onClick={clearCart} sx={{ alignSelf: 'flex-start' }}>
            Очистить список
          </Button>
        </Stack>

        <Paper variant="outlined" sx={{ p: 2 }}>
          <Stack spacing={1.5}>
            <Typography variant="h6" component="h3">
              Итого
            </Typography>
            <Typography>Мест: {getCartCount(cartItems)}</Typography>
            <Typography>Сумма: {formatPrice(total)}</Typography>
            {discount > 0 && (
              <Typography color="success.main">Скидка: -{formatPrice(discount)}</Typography>
            )}
            <Divider />
            <Typography variant="h6">К оплате: {formatPrice(finalTotal)}</Typography>

            <Box component="form" onSubmit={handleApplyPromo} sx={{ display: 'flex', gap: 1 }}>
              <TextField
                label="Промокод"
                size="small"
                value={promoInput}
                onChange={(event) => setPromoInput(event.target.value)}
              />
              <Button type="submit" variant="outlined">
                Применить
              </Button>
            </Box>

            {promoMessage && (
              <Alert severity={promoMessage.isValid ? 'success' : 'warning'}>
                {promoMessage.message}
              </Alert>
            )}

            <Button component={Link} to="/order" variant="contained">
              Оформить заявку
            </Button>
          </Stack>
        </Paper>
      </Box>
    </main>
  );
}

export default CartPage;
