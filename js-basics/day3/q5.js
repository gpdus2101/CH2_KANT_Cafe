// console.log('주문 접수');

// setTimeout(() => {
//     console.log('커피 완성');
// }, 1000);

// console.log('다음 손님 받기');

// 커피를 만드는 비동기 함수
function makeCoffee(menu, ms) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (menu === '') {
                // 주문 실패
                reject(new Error('메뉴를 선택해 주세요'));
            } else {
                // 주문 성공
                resolve(`${menu} 완성`);
            }
        }, ms);
    });
}

async function main() {
    console.log('커피 주문 시작');

    try {
        const order = await makeCoffee('아메리카노', 1000);
        console.log(order);
        const order2 = await makeCoffee('카페라떼', 1500);
        console.log(order2);
        const order3 = await makeCoffee('', 500);
        console.log(order3);
    } catch (error) {
        console.error('주문 실패: ', error.message);
    }
}

main();

async function getData() {
    const url = 'https://jsonplaceholder.typicode.com/todos/1';

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('데이터 요청 실패');
        }

        const result = await response.json();
        console.log(result.title);
        console.log(result.completed);
    } catch (error) {
        console.error('오류 발생', error.message);
    }
}

getData();
