import { Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main className="app-main">
      <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
          <Typography variant="h4" component="h2">
            Парусная школа «Парус»
          </Typography>
          <Typography>
            Это SPA-версия сайта парусной школы, который раньше был сделан на HTML, CSS и JavaScript.
            Здесь можно выбрать курс, посмотреть подробности и оставить заявку.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button component={Link} to="/catalog" variant="contained">
              Перейти к курсам
            </Button>
            <Button component={Link} to="/order" variant="outlined">
              Оставить заявку
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </main>
  );
}

export default HomePage;
