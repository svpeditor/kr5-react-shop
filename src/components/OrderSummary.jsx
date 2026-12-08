import { Alert, Button, Divider, List, ListItem, ListItemText, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/cartUtils';

function OrderSummary({ items, total, discount }) {
  if (items.length === 0) {
    return (
      <Alert
        severity="info"
        action={
          <Button component={Link} to="/catalog" color="inherit" size="small" sx={{ whiteSpace: 'nowrap' }}>
            К курсам
          </Button>
        }
      >
        В «Мои записи» пока нет курсов. Можно выбрать курс в каталоге или отправить заявку на консультацию.
      </Alert>
    );
  }

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" component="h3">
        Курсы в заявке
      </Typography>
      <List dense disablePadding>
        {items.map((item) => (
          <ListItem key={item.id} disableGutters>
            <ListItemText
              primary={item.title}
              secondary={`Мест: ${item.quantity} × ${formatPrice(item.price)}`}
            />
            <Typography>{formatPrice(item.price * item.quantity)}</Typography>
          </ListItem>
        ))}
      </List>
      <Divider sx={{ my: 1 }} />
      {discount > 0 && (
        <Typography color="success.main">Скидка по промокоду: -{formatPrice(discount)}</Typography>
      )}
      <Typography sx={{ fontWeight: 700 }}>К оплате: {formatPrice(total - discount)}</Typography>
    </Paper>
  );
}

export default OrderSummary;
