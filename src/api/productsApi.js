const BASE_URL = import.meta.env.BASE_URL;
const PRODUCTS_URL = `${BASE_URL}products.json`;

// пути к картинкам в products.json начинаются от корня сайта,
// на GitHub Pages перед ними нужно добавить /kr5-react-shop/
function withBaseUrl(path) {
  return `${BASE_URL}${path.replace(/^\//, '')}`;
}

function normalizeProduct(product) {
  return {
    ...product,
    image: product.image ? withBaseUrl(product.image) : product.image
  };
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }

  return response.json();
}

export async function getProducts(options = {}) {
  const products = await requestJson(PRODUCTS_URL, options);
  return products.map(normalizeProduct);
}

export async function getProductById(productId, options = {}) {
  const products = await getProducts(options);
  const numericProductId = Number(productId);

  return products.find((product) => product.id === numericProductId) || null;
}
