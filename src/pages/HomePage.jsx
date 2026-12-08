import { Box, Button, Card, CardActionArea, CardContent, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { getCategoryList, getCategoryTitle } from '../utils/productUtils';

const categoryTexts = {
  beginner: 'Первые выходы на воду вместе с инструктором',
  skipper: 'Управление яхтой, навигация и швартовка',
  kids: 'Группы для детей от 7 до 14 лет',
  regatta: 'Подготовка к регате и работа экипажа'
};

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

      <Typography variant="h5" component="h2" sx={{ mt: 4, mb: 2 }}>
        Направления
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
          gap: 2
        }}
      >
        {getCategoryList().map((category) => (
          <Card key={category} variant="outlined">
            <CardActionArea component={Link} to={`/catalog?category=${category}`} sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" component="h3">
                  {getCategoryTitle(category)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {categoryTexts[category]}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </main>
  );
}

export default HomePage;
