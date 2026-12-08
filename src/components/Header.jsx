import DarkModeIcon from '@mui/icons-material/DarkMode';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LightModeIcon from '@mui/icons-material/LightMode';
import SailingIcon from '@mui/icons-material/Sailing';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  AppBar,
  Badge,
  Box,
  Button,
  IconButton,
  Toolbar,
  Tooltip,
  Typography
} from '@mui/material';
import { NavLink, useLocation } from 'react-router-dom';
import { useShop } from '../hooks/useShop';
import { useThemeMode } from '../hooks/useThemeMode';
import { getCartCount } from '../utils/cartUtils';

function Header() {
  const { pathname } = useLocation();
  const { cartItems, favoriteIds } = useShop();
  const cartCount = getCartCount(cartItems);
  const { mode, toggleMode } = useThemeMode();
  const themeLabel = mode === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему';

  function getButtonVariant(path) {
    const isActive = path === '/' ? pathname === '/' : pathname.startsWith(path);
    return isActive ? 'contained' : 'text';
  }

  return (
    <AppBar position="static" color="default" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <Toolbar sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', py: 1 }}>
        <Box
          sx={{
            flexGrow: 1,
            flexBasis: { xs: 'calc(100% - 56px)', md: 'auto' },
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}
        >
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

        <Box
          component="nav"
          aria-label="Основная навигация"
          sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, order: 2 }}
        >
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
            to="/favorites"
            variant={getButtonVariant('/favorites')}
            startIcon={
              <Badge badgeContent={favoriteIds.length} color="secondary">
                <FavoriteIcon />
              </Badge>
            }
          >
            Избранное
          </Button>
          <Button
            component={NavLink}
            to="/cart"
            variant={getButtonVariant('/cart')}
            startIcon={
              <Badge badgeContent={cartCount} color="secondary">
                <ShoppingCartIcon />
              </Badge>
            }
          >
            Мои записи
          </Button>
        </Box>
        <Tooltip title={themeLabel}>
          <IconButton aria-label={themeLabel} onClick={toggleMode} sx={{ order: { xs: 1, md: 3 } }}>
            {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
