import { orders } from './storage.js';

const ordersList = document.querySelector('.js-orders');

export function renderOrders(orders) {
  console.log(orders);

  const markup = orders.map(
    order => {
      const disabled = order.status === 'new' ? '' : 'disabled';  
      `
  <li class="order-card">
  <h2>${order.customer}</h2>
  <p>Товар: ${order.product}</p>
  <p>Кількість: ${order.quantity}</p>
  <p>Статус:${order.status}</p>
  <button class="js-check-order" type="button" data-id="${order.id}" ${disabled}>Перевірити</button>
</li>`
  }).join('');

  ordersList.innerHTML(markup);

}

//renderOrders(orders);

// Створіть картки через map() і join('').
// Додайте disabled кнопкам, якщо status !== 'new'.
// Запишіть розмітку в ordersList.innerHTML.
// Викличте renderOrders() для масиву orders.s