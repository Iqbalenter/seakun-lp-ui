// plugins/add-stores.js
import OrderListStore from 'order/stores/order-list.js'
import ReminderListStore from 'reminder/stores/reminder.js'
import ChatListStore from 'chat/stores/chat.js'
import SekeranjangProductStore from 'sekeranjang/stores/sekeranjang-product.js'
import SekeranjangOrderStore from 'sekeranjang/stores/sekeranjang-order.js'
import ChatWidgetStore from 'order/stores/chat.js'

export default ({ store }) => {
  store.registerModule('order', OrderListStore)
  store.registerModule('reminder', ReminderListStore)
  store.registerModule('chat', ChatListStore)
  store.registerModule('sekeranjangProduct', SekeranjangProductStore)
  store.registerModule('sekeranjangOrder', SekeranjangOrderStore)
  store.registerModule('chatWidget', ChatWidgetStore)
}
