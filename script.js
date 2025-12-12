//characterCount
const text = "Hello World!";
const characterCount = text.length;
console.log(characterCount); 

//reverseString
function reverseString(str) {
  const splitString = str.split("");
  const reverseArray = splitString.reverse();
  const joinArray = reverseArray.join("");
  return joinArray;
}
console.log(reverseString("bonjour")); 


//capitalizeFirstLetter
function capitalizeFirstLetter(str) {
  if (str.length === 0) {
    return "";
  }
  const firstLetterCap = str.charAt(0).toUpperCase();
  const restOfString = str.slice(1);
  return firstLetterCap + restOfString;
}
const input = "hello world";
const output = capitalizeFirstLetter(input);
console.log(output); 


//ArrayFunctions
//findmaximumandminimum
function findMax(arr) {
  return Math.max(...arr);
}
function findMin(arr) {
  return Math.min(...arr);
}
console.log(findMax([54, 23, 11, 17, 10]));
console.log(findMin([54, 23, 11, 17, 10]));

//sumofarray
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
console.log(sumArray([1, 2, 3, 4]));

//filterarray
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}
const bigNums = filterArray([5, 12, 8, 15, 3], num => num > 10);
console.log(bigNums);


//mathematicalfunctions
//factorial
function factorial(n) {
  if (n < 0) return "Invalid input";
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}
console.log(factorial(5));

//primenumbercheck
function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}
console.log(isPrime(17));
console.log(isPrime(4));

//fibonaccisequence
function fibonacciSequence(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  
  const sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence[i] = sequence[i - 1] + sequence[i - 2];
  }
  return sequence;
}
console.log(fibonacciSequence(5));