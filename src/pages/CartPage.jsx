import { Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <main className="app-main">
      <Paper variant="outlined" sx={{ p: 3 }}>
        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
          <Typography variant="h5" component="h2">
            Мои записи
          </Typography>
          <Typography>
            Пока это заготовка. Полноценную корзину с записями на курсы сделаю как самостоятельную доработку КР №5.
          </Typography>
          <Button component={Link} to="/catalog" variant="contained">
            Вернуться к курсам
          </Button>
        </Stack>
      </Paper>
    </main>
  );
}

export default CartPage;
