import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main className="app-main">
      <section className="home-page">
        <h2>Парусная школа «Парус» на React</h2>
        <p>
          Это SPA-версия сайта парусной школы, который раньше был сделан на HTML, CSS и JavaScript.
          Здесь можно выбрать курс, посмотреть подробности и оставить заявку.
        </p>

        <div className="home-page__actions">
          <Link className="button-link" to="/catalog">
            Перейти к курсам
          </Link>
          <Link className="button-link button-link--secondary" to="/order">
            Оставить заявку
          </Link>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
