import { useEffect, useState } from 'react';
import { ShopContext } from '../hooks/useShop';

const CART_STORAGE_KEY = 'kr5-react-shop-cart';
const FAVORITES_STORAGE_KEY = 'kr5-react-shop-favorites';
const PROMO_STORAGE_KEY = 'kr5-react-shop-promo';

// читает массив из localStorage, если там мусор - возвращает пустой массив
function readList(key) {
  const saved = localStorage.getItem(key);

  if (!saved) {
    return [];
  }

  try {
    const list = JSON.parse(saved);
    return Array.isArray(list) ? list : [];
  } catch {
    localStorage.removeItem(key);
    return [];
  }
}

export function ShopProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => readList(CART_STORAGE_KEY));
  const [favoriteIds, setFavoriteIds] = useState(() => readList(FAVORITES_STORAGE_KEY));
  const [promoCode, setPromoCode] = useState(() => localStorage.getItem(PROMO_STORAGE_KEY) || '');

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  useEffect(() => {
    localStorage.setItem(PROMO_STORAGE_KEY, promoCode);
  }, [promoCode]);

  function addToCart(product) {
    setCartItems((prevItems) => {
      const foundItem = prevItems.find((item) => item.id === product.id);

      if (foundItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, 10) }
            : item
        );
      }

      return [
        ...prevItems,
        {
          id: product.id,
          title: product.title,
          category: product.category,
          price: product.price,
          image: product.image,
          quantity: 1
        }
      ];
    });
  }

  function changeQuantity(productId, delta) {
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id !== productId) {
          return item;
        }

        const quantity = Math.min(Math.max(item.quantity + delta, 1), 10);
        return { ...item, quantity };
      })
    );
  }

  function removeFromCart(productId) {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  }

  function clearCart() {
    setCartItems([]);
    setPromoCode('');
  }

  function toggleFavorite(productId) {
    setFavoriteIds((prevIds) =>
      prevIds.includes(productId)
        ? prevIds.filter((id) => id !== productId)
        : [...prevIds, productId]
    );
  }

  const value = {
    cartItems,
    favoriteIds,
    promoCode,
    setPromoCode,
    addToCart,
    changeQuantity,
    removeFromCart,
    clearCart,
    toggleFavorite
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
