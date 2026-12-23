console.log("Hello QA World");

const environment: string = "QA";

console.log("Hello Automation " + environment); // concatenacion de strings

//String interpolation
console.log(`Hello Automation ${environment}`); // interpolacion de strings


let testRun: number = 0;
console.log(`Test Ejecutados: ${testRun}`);
testRun = testRun + 3;
console.log(`Test Ejecutados: ${testRun}`); // interpolacion de strings

console.log(`Node: ${process.version}`); // interpolacion de strings