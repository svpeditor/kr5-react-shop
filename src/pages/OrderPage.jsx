import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  FormHelperText,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { sendOrder } from '../api/ordersApi';
import FormField from '../components/FormField';
import OrderSummary from '../components/OrderSummary';
import OrdersHistory from '../components/OrdersHistory';
import { useShop } from '../hooks/useShop';
import { getCartTotal, getDiscount } from '../utils/cartUtils';
import { validateOrderForm } from '../utils/formValidation';

const ORDER_DRAFT_STORAGE_KEY = 'kr5-react-shop-order-draft';
const ORDERS_STORAGE_KEY = 'kr5-react-shop-orders';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  comment: '',
  consent: false
};

// черновик читается сразу при создании состояния, поэтому он не теряется в StrictMode
function readDraft() {
  const savedDraft = localStorage.getItem(ORDER_DRAFT_STORAGE_KEY);

  if (!savedDraft) {
    return initialFormData;
  }

  try {
    return { ...initialFormData, ...JSON.parse(savedDraft) };
  } catch {
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    return initialFormData;
  }
}

function readOrders() {
  try {
    const savedOrders = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY));
    return Array.isArray(savedOrders) ? savedOrders : [];
  } catch {
    return [];
  }
}

function OrderPage() {
  const { cartItems, promoCode, clearCart } = useShop();
  const [formData, setFormData] = useState(readDraft);
  const [orders, setOrders] = useState(readOrders);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formMessage, setFormMessage] = useState(null);

  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;
  const total = getCartTotal(cartItems);
  const discount = getDiscount(total, promoCode);

  useEffect(() => {
    localStorage.setItem(ORDER_DRAFT_STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  function handleFieldChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: type === 'checkbox' ? checked : value
    }));

    setFormMessage(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      setFormMessage({ type: 'error', text: 'Проверьте поля формы.' });
      return;
    }

    setIsSending(true);

    const order = await sendOrder({
      customer: {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        comment: formData.comment.trim()
      },
      items: cartItems,
      promoCode,
      total: total - discount
    });

    setOrders((prevOrders) => [order, ...prevOrders]);
    setFormMessage({
      type: 'success',
      text: `Заявка № ${order.number} отправлена. Мы перезвоним в течение дня.`
    });
    setFormData(initialFormData);
    setIsSubmitted(false);
    setIsSending(false);
    clearCart();
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
  }

  function handleReset() {
    setFormData(initialFormData);
    setFormMessage(null);
    setIsSubmitted(false);
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
  }

  return (
    <main className="app-main">
      <Paper variant="outlined" sx={{ p: { xs: 2, md: 4 }, maxWidth: 720 }}>
        <Typography variant="h4" component="h2" gutterBottom>
          Заявка на обучение
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Заполните форму. Данные сохраняются как черновик в браузере.
        </Typography>

        <Box sx={{ mb: 3 }}>
          <OrderSummary items={cartItems} total={total} discount={discount} />
        </Box>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={1}>
            <FormField
              label="Имя"
              name="name"
              value={formData.name}
              error={isSubmitted ? errors.name : ''}
              onChange={handleFieldChange}
              placeholder="Введите имя"
            />

            <FormField
              label="E-mail"
              name="email"
              type="email"
              value={formData.email}
              error={isSubmitted ? errors.email : ''}
              onChange={handleFieldChange}
              placeholder="example@mail.ru"
            />

            <FormField
              label="Телефон"
              name="phone"
              type="tel"
              value={formData.phone}
              error={isSubmitted ? errors.phone : ''}
              onChange={handleFieldChange}
              placeholder="+7 999 000-00-00"
            />

            <FormField
              label="Комментарий"
              name="comment"
              value={formData.comment}
              error={isSubmitted ? errors.comment : ''}
              onChange={handleFieldChange}
              placeholder="Например, удобные дни для занятий"
              as="textarea"
            />

            <Box>
              <FormControlLabel
                control={
                  <Checkbox
                    name="consent"
                    checked={formData.consent}
                    onChange={handleFieldChange}
                  />
                }
                label="Согласен на обработку персональных данных"
              />
              <FormHelperText error={isSubmitted && Boolean(errors.consent)}>
                {isSubmitted && errors.consent ? errors.consent : ' '}
              </FormHelperText>
            </Box>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                type="submit"
                variant="contained"
                disabled={isSending}
                startIcon={isSending ? <CircularProgress size={18} color="inherit" /> : null}
              >
                {isSending ? 'Отправляем...' : 'Отправить заявку'}
              </Button>
              <Button type="button" variant="outlined" onClick={handleReset} disabled={isSending}>
                Очистить черновик
              </Button>
            </Stack>

            {formMessage && (
              <Alert severity={formMessage.type} aria-live="polite" sx={{ mt: 2 }}>
                {formMessage.text}
              </Alert>
            )}
          </Stack>
        </Box>
      </Paper>

      <OrdersHistory orders={orders} />
    </main>
  );
}

export default OrderPage;
