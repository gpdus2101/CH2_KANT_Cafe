const text1 = '{"menu":"카페라떼","qty":2,"customer":{"name":"김칸트"}}';
const text2 = '{menu: 카페라떼}';

function parseOrder(text) {
    try {
        return JSON.parse(text); // JSON -> Object
    } catch (error) {
        console.log('주문 읽기 실패: ', error.name);
        return null;
    } finally {
        console.log('주문 데이터 확인 끝');
    }
}

const order1 = parseOrder(text1);
const order2 = parseOrder(text2);
console.log(order1?.customer?.name ?? '비회원');
console.log(order1?.customer?.phone ?? '연락처 없음');
console.log(order2?.menu ?? '주문 없음');

function usePoint(point, price) {
    if (price > point) throw new Error('포인트가 부족합니다.');
    console.log(`남은 포인트: ${point - price}P`);
}

try {
    usePoint(10_000, 4_500);
    usePoint(5_500, 9_000);
} catch (error) {
    console.log(`결제 실패: ${error.message}`);
}
