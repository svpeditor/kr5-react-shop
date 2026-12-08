import { List, ListItem, ListItemText, Paper, Typography } from '@mui/material';
import { formatPrice } from '../utils/cartUtils';

function OrdersHistory({ orders }) {
  if (orders.length === 0) {
    return null;
  }

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, md: 3 }, mt: 3, maxWidth: 720 }}>
      <Typography variant="h5" component="h2">
        Мои заявки
      </Typography>
      <List>
        {orders.map((order) => (
          <ListItem key={order.number} disableGutters divider>
            <ListItemText
              primary={`Заявка № ${order.number} от ${new Date(order.createdAt).toLocaleString('ru-RU')}`}
              secondary={
                order.items.length > 0
                  ? `${order.items.map((item) => item.title).join(', ')}. Сумма: ${formatPrice(order.total)}`
                  : 'Консультация'
              }
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}

export default OrdersHistory;
