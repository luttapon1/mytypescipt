function funA() {
  console.log("Function A executed.");
}

function funB(paraml: number, param2: string) {
  console.log("Function B executed with parameters:", paraml, param2);
}

funA();
funB(42, "Hello TypeScript");
