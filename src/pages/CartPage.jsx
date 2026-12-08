import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <main className="app-main">
      <section className="cart-page">
        <h2>Мои записи</h2>
        <p>
          Пока это заготовка. Полноценную корзину с записями на курсы сделаю как самостоятельную доработку КР №5.
        </p>
        <Link className="button-link" to="/catalog">
          Вернуться к курсам
        </Link>
      </section>
    </main>
  );
}

export default CartPage;
