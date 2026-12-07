let orders = [];
const form = document.getElementById('order-form');
const orderMsg = document.getElementById('order-msg');
const orderList = document.getElementById('order-list');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(form));
    const order = { ...data, no: orders.length + 1 };
    orders = [...orders, order];

    orderMsg.textContent = `${order.customer}님, ${order.menu} ${order.qty}잔 주문 완료! (주문번호 ${order.no})`;

    const list = document.createElement('li');
    list.textContent = `#${order.no} ${order.customer} - ${order.menu} x ${order.qty}`;
    orderList.append(list);
    console.log(orders.length, typeof order.qty);

    form.reset();
});
