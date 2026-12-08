import SailingIcon from '@mui/icons-material/Sailing';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Toolbar,
  Typography
} from '@mui/material';
import { NavLink, useLocation } from 'react-router-dom';

function Header() {
  const { pathname } = useLocation();

  function getButtonVariant(path) {
    const isActive = path === '/' ? pathname === '/' : pathname.startsWith(path);
    return isActive ? 'contained' : 'text';
  }

  return (
    <AppBar position="static" color="default" elevation={0} sx={{ borderBottom: '1px solid #d0d5dd' }}>
      <Toolbar sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', py: 1 }}>
        <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
          <SailingIcon color="primary" />
          <Box>
            <Typography variant="h6" component="h1" color="primary">
              Парус
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Парусная школа на Клязьминском водохранилище
            </Typography>
          </Box>
        </Box>

        <Button component={NavLink} to="/" end variant={getButtonVariant('/')}>
          Главная
        </Button>
        <Button component={NavLink} to="/catalog" variant={getButtonVariant('/catalog')}>
          Курсы
        </Button>
        <Button component={NavLink} to="/order" variant={getButtonVariant('/order')}>
          Заявка
        </Button>
        <Button
          component={NavLink}
          to="/cart"
          variant={getButtonVariant('/cart')}
          startIcon={
            <Badge badgeContent={0} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          }
        >
          Мои записи
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
