// промокоды школы: процент или фиксированная сумма
export const PROMO_CODES = {
  PARUS10: {
    type: 'percent',
    value: 10,
    minTotal: 0,
    title: 'скидка 10% на все курсы'
  },
  VETER1000: {
    type: 'fixed',
    value: 1000,
    minTotal: 20000,
    title: 'скидка 1000 руб. при записи от 20 000 руб.'
  }
};

export function getCartCount(cartItems) {
  return cartItems.reduce((sum, item) => sum + item.quantity, 0);
}

export function getCartTotal(cartItems) {
  return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function checkPromoCode(code, total) {
  const promo = PROMO_CODES[code.trim().toUpperCase()];

  if (!promo) {
    return { isValid: false, message: 'Такого промокода нет.' };
  }

  if (total < promo.minTotal) {
    return {
      isValid: false,
      message: `Промокод работает при сумме от ${promo.minTotal.toLocaleString('ru-RU')} руб.`
    };
  }

  return { isValid: true, message: `Промокод применён: ${promo.title}.` };
}

export function getDiscount(total, code) {
  const promo = PROMO_CODES[code];

  if (!promo || total < promo.minTotal) {
    return 0;
  }

  if (promo.type === 'percent') {
    return Math.round((total * promo.value) / 100);
  }

  return Math.min(promo.value, total);
}

export function formatPrice(value) {
  return `${value.toLocaleString('ru-RU')} руб.`;
}
