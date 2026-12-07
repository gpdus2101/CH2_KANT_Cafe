const PRICE = 4500;
let qty = 0;
const minusBtn = document.getElementById('minus');
const plusBtn = document.getElementById('plus');
const qtyEl = document.getElementById('qty');
const totalEl = document.getElementById('total');
const textareaEl = document.getElementById('request');
let spanEl = document.getElementById('req-len');

function render() {
    const total = PRICE * qty;
    qtyEl.textContent = qty;
    totalEl.textContent = total.toLocaleString('ko-KR') + '원';
}

minusBtn.addEventListener('click', (event) => {
    if (qty == 0) return;
    qty -= 1;
    render();
    console.log(event.target.id, qty);
});

plusBtn.addEventListener('click', (event) => {
    qty += 1;
    render();
    console.log(event.target.id, qty);
});

textareaEl.addEventListener('input', (event) => {
    let textLength = event.target.value.length;
    spanEl.textContent = `${textLength}/30`;
    if (textLength >= 25) spanEl.classList.add('warn');
});
