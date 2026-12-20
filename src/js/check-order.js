import { orders, saveOrders } from './storage.js';
import { renderOrders } from './render-orders.js';

const ordersList = document.querySelector('.js-orders');

export function checkOrder(order) {
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (order.isAvailable === true) {
        resolve({ id: order.id, status: 'ready' });
          
      }
      else {
        reject({ id: order.id, status: 'unavailable' });
      }
    }, 1000);
  });
}
  // Поверніть проміс із затримкою 1000 мс.
  // Для доступного товару викличте resolve() зі статусом ready.
  // Для недоступного — reject() зі статусом unavailable.

export function setupOrderCheck(orders) {


  ordersList.addEventListener('click', (e) => {
    const button = e.target.closest('.js-check-order');
    
    if (!button) {
      return;
    }

    const orderId = button.dataset.id;

    const order = orders.find((order) => String(order.id) === orderId);
 

    if (!order) {
      return;
    }

    button.disabled = true;

    checkOrder(order)
      .then(result => {
        order.status = result.status;
      })
      .catch(error => {
        order.status = error.status;
      })
      .finally(() => {
        saveOrders(orders);
        renderOrders(orders);
      });
  });
}


setupOrderCheck(orders);
  

  // Додайте делегований слухач click на ordersList.
  // Знайдіть кнопку й замовлення за data-id.
  // Вимкніть кнопку та викличте checkOrder(order).
  // Обробіть результат через then(), catch() і finally().
  // У finally() збережіть і повторно відобразіть orders.

// Викличте setupOrderCheck() для масиву orders.
