function funC() : string {
    console.log("Function C executed");
    return "C";
}

function funD(n1: number, n2: number, n3: number): number {
    return n1 + n2 + n3;
}


let result = funD(10, 20, 30);
console.log("Result of funD:", result);