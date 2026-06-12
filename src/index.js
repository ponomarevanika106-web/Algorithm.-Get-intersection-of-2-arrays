function getCommonElements(a, b) {
  const setA = new Set(a);
  const result = [];

  for (const x of new Set(b)) {
    if (setA.has(x)) result.push(x);
  }

  return result; 
}
const randomArrayA = Array.from({ length: 10000 }, () => Math.floor(Math.random() * 101));
const randomArrayB = Array.from({ length: 10000 }, () => Math.floor(Math.random() * 101));

console.log("--- СТАРТ ТЕСТУ ---");

console.time("Час обробки 10 000 елементів");
const finalResult = getCommonElements(randomArrayA, randomArrayB);
console.timeEnd("Час обробки 10 000 елементів");

console.log("Скільки спільних чисел знайдено (макс 101):", finalResult.length);
console.log("Отримані унікальні числа (відсортовані):", finalResult.sort((x, y) => x - y));

