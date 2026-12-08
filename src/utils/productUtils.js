const categoryTitles = {
  beginner: 'Для новичков',
  skipper: 'Шкиперам',
  kids: 'Детям',
  regatta: 'Регаты'
};

export const sortOptions = [
  { value: 'default', title: 'По умолчанию' },
  { value: 'price-asc', title: 'Сначала дешевле' },
  { value: 'price-desc', title: 'Сначала дороже' },
  { value: 'rating-desc', title: 'По рейтингу' },
  { value: 'title-asc', title: 'По названию А-Я' }
];

export function getCategoryTitle(category) {
  return categoryTitles[category] || category;
}

export function getCategoryList() {
  return Object.keys(categoryTitles);
}

export function isKnownCategory(category) {
  return category === 'all' || category in categoryTitles;
}

export function isKnownSortType(sortType) {
  return sortOptions.some((option) => option.value === sortType);
}

// возвращает товары одной страницы и общее число страниц
export function getPage(products, page, pageSize) {
  const pageCount = Math.max(Math.ceil(products.length / pageSize), 1);
  const safePage = Math.min(Math.max(page, 1), pageCount);
  const start = (safePage - 1) * pageSize;

  return {
    pageCount,
    page: safePage,
    items: products.slice(start, start + pageSize)
  };
}

export function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery === '') {
    return products;
  }

  return products.filter((product) =>
    product.title.toLowerCase().includes(normalizedQuery)
  );
}

export function filterProductsByCategory(products, category) {
  if (category === 'all') {
    return products;
  }

  return products.filter((product) => product.category === category);
}

export function sortProducts(products, sortType) {
  const productsCopy = [...products];

  if (sortType === 'price-asc') {
    return productsCopy.sort((a, b) => a.price - b.price);
  }

  if (sortType === 'price-desc') {
    return productsCopy.sort((a, b) => b.price - a.price);
  }

  if (sortType === 'rating-desc') {
    return productsCopy.sort((a, b) => b.rating - a.rating);
  }

  if (sortType === 'title-asc') {
    return productsCopy.sort((a, b) => a.title.localeCompare(b.title));
  }

  return productsCopy;
}

export function getPreparedProducts(products, query, category, sortType) {
  let result = [...products];

  result = searchProducts(result, query);
  result = filterProductsByCategory(result, category);
  result = sortProducts(result, sortType);

  return result;
}
