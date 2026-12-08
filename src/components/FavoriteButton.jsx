import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { IconButton, Tooltip } from '@mui/material';
import { useShop } from '../hooks/useShop';

function FavoriteButton({ product }) {
  const { favoriteIds, toggleFavorite } = useShop();
  const isFavorite = favoriteIds.includes(product.id);
  const label = isFavorite ? 'Убрать из избранного' : 'Добавить в избранное';

  return (
    <Tooltip title={label}>
      <IconButton
        aria-label={label}
        aria-pressed={isFavorite}
        color={isFavorite ? 'secondary' : 'default'}
        onClick={() => toggleFavorite(product.id)}
      >
        {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
      </IconButton>
    </Tooltip>
  );
}

export default FavoriteButton;
