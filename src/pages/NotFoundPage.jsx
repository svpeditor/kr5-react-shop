import { Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <main className="app-main">
      <Paper variant="outlined" sx={{ p: 3 }}>
        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
          <Typography variant="h5" component="h2">
            Страница не найдена
          </Typography>
          <Typography>
            Возможно, адрес был введён неправильно или такой страницы больше нет.
          </Typography>
          <Button component={Link} to="/" variant="contained">
            Вернуться на главную
          </Button>
        </Stack>
      </Paper>
    </main>
  );
}

export default NotFoundPage;
