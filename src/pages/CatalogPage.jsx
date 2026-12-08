import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { getPreparedProducts } from '../utils/productUtils';

const ADDED_COUNT_STORAGE_KEY = 'kr5-react-shop-added-count';

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [addedCount, setAddedCount] = useState(() => {
    const savedCount = localStorage.getItem(ADDED_COUNT_STORAGE_KEY);

    if (!savedCount) {
      return 0;
    }

    return Number(savedCount) || 0;
  });

  useEffect(() => {
    localStorage.setItem(ADDED_COUNT_STORAGE_KEY, String(addedCount));
  }, [addedCount]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProducts = await getProducts({
          signal: controller.signal
        });

        setProducts(loadedProducts);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить курсы.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  function handleAddToCart(product) {
    console.log(`Курс добавлен: ${product.title}`);
    setAddedCount((prevCount) => prevCount + 1);
  }

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  return (
    <main className="app-main">
      <section className="catalog-page">
        <div className="catalog-page__header">
          <h2>Курсы и занятия</h2>
          <p>
            Найдено курсов: <strong>{visibleProducts.length}</strong>
          </p>
          <p>
            Добавлено курсов: <strong>{addedCount}</strong>
          </p>
        </div>

        <CatalogControls
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          sortType={sortType}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onSortChange={setSortType}
        />

        {isLoading && (
          <p className="status-message">Загрузка курсов...</p>
        )}

        {!isLoading && error && (
          <div className="status-message status-message--error">
            <p>{error}</p>
            <button className="button-link" type="button" onClick={handleRetry}>
              Попробовать снова
            </button>
          </div>
        )}

        {!isLoading && !error && (
          <ProductList
            products={visibleProducts}
            onAddToCart={handleAddToCart}
          />
        )}
      </section>
    </main>
  );
}

export default CatalogPage;
