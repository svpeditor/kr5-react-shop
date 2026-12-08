// Настоящего сервера у проекта нет, поэтому отправка заявки имитируется задержкой.
const SEND_DELAY = 800;

function createOrderNumber() {
  return String(Date.now()).slice(-6);
}

export function sendOrder(order) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ...order,
        number: createOrderNumber(),
        createdAt: new Date().toISOString()
      });
    }, SEND_DELAY);
  });
}
