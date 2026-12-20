import { orders } from'./js/storage.js';
import { renderOrders} from './js/render-orders.js';
import { setupOrderCheck} from  './js/check-order.js';
import { setupOrderDelivery } from './js/send-orders.js';


renderOrders(orders);
setupOrderCheck(orders);
setupOrderDelivery(orders);