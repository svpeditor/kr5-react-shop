import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import FavoriteButton from './FavoriteButton';
import { getCategoryTitle } from '../utils/productUtils';

function ProductCard({ product, onAddToCart }) {
  const formattedPrice = `${product.price.toLocaleString('ru-RU')} руб.`;

  return (
    <Card variant="outlined" sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {product.image && (
        <CardMedia
          component="img"
          image={product.image}
          alt={product.title}
          sx={{ aspectRatio: '4 / 3' }}
        />
      )}

      <CardContent sx={{ flexGrow: 1 }}>
        <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
          <Chip label={getCategoryTitle(product.category)} size="small" />
          <Chip
            label={product.isAvailable ? 'Есть места' : 'Набор закрыт'}
            size="small"
            color={product.isAvailable ? 'success' : 'default'}
            variant="outlined"
          />
          <Box sx={{ flexGrow: 1 }} />
          <FavoriteButton product={product} />
        </Stack>

        <Typography variant="h6" component="h3" gutterBottom>
          {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {product.description}
        </Typography>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          {formattedPrice}
        </Typography>
        <Typography variant="body2">Рейтинг: {product.rating}</Typography>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2, justifyContent: 'space-between' }}>
        <Button component={Link} to={`/catalog/${product.id}`} size="small">
          Подробнее
        </Button>
        <Button
          variant="contained"
          size="small"
          disabled={!product.isAvailable}
          onClick={() => onAddToCart(product)}
        >
          {product.isAvailable ? 'Записаться' : 'Недоступно'}
        </Button>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
