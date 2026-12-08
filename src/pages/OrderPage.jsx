import { Alert, Box, Button, Paper, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import FormField from '../components/FormField';
import { validateOrderForm } from '../utils/formValidation';

const ORDER_DRAFT_STORAGE_KEY = 'kr5-react-shop-order-draft';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  comment: ''
};

function OrderPage() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formMessage, setFormMessage] = useState('');

  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  useEffect(() => {
    const savedDraft = localStorage.getItem(ORDER_DRAFT_STORAGE_KEY);

    if (!savedDraft) {
      return;
    }

    try {
      const parsedDraft = JSON.parse(savedDraft);

      setFormData({
        ...initialFormData,
        ...parsedDraft
      });
    } catch {
      localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(ORDER_DRAFT_STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  function handleFieldChange(event) {
    const { name, value } = event.target;

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value
    }));

    setFormMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      setFormMessage('Проверьте поля формы.');
      return;
    }

    console.table(formData);
    setFormMessage('Заявка подготовлена. Данные выведены в консоль.');
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    setFormData(initialFormData);
    setIsSubmitted(false);
  }

  function handleReset() {
    setFormData(initialFormData);
    setFormMessage('');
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

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button type="submit" variant="contained">
                Отправить заявку
              </Button>
              <Button type="button" variant="outlined" onClick={handleReset}>
                Очистить черновик
              </Button>
            </Stack>

            {formMessage && (
              <Alert severity={isSubmitted ? 'error' : 'success'} aria-live="polite" sx={{ mt: 2 }}>
                {formMessage}
              </Alert>
            )}
          </Stack>
        </Box>
      </Paper>
    </main>
  );
}

export default OrderPage;
