const title = document.querySelector('#cafe-title');
const menuList = document.querySelector('.menu-list');
const menuItems = document.querySelectorAll('.menu-list .menu');

console.log(title.textContent);
console.log(menuItems.length);

menuItems.forEach((menu, index) => {
  console.log(`${index + 1}. ${menu.textContent}`);
});

title.textContent = 'KANT 카페 메뉴판';
menuItems[1].classList.add('best');
menuItems[3].classList.toggle('soldout');
console.log('녹차라떼 품절 여부: ', menuItems[3].classList.contains('soldout'));

const iceTea = document.createElement('li');
iceTea.textContent = '아이스티';
iceTea.classList.add('menu');
menuList.append(iceTea);

menuItems[2].remove();
const notice = document.querySelector('#notice');
notice.innerHTML = '<b>NEW</b> 아이스티 출시!';
console.log('최종 메뉴 수:', menuItems.length);
