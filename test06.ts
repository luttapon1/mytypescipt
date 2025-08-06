let sum1 = function(n1: number, n2: number) {
  console.log(n1 + n2);
}

let sum2 = (n1: number, n2: number) => {
  console.log(n1 + n2);
}

let sum3 = (n1: number, n2: number): number => {
  return n1 + n2;
}

sum1(5, 10);
sum2(15, 20);
console.log(sum3(25, 30));