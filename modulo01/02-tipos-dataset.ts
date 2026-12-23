const baseUrl: string = "https://omnipizza-frontend.onrender.com";
console.log(baseUrl);
console.log(`Base URL: ${baseUrl}`); // interpolacion de strings    

//enum es una lista de valores constantes, que no cambian en tiempo de ejecucion

enum MarketCode{
    MX = "MX",
    US = "US",
    CCH = "CH",
    JP = "JP",
    SA = "SA"   
}

const selectedMarket: MarketCode = MarketCode.MX;
console.log(`Selected Market: ${selectedMarket}`);

const pizzaPrice: number = 120;
const quantity: number = 2;
const subtotal: number = pizzaPrice * quantity;

const isCheckoutReady: boolean = subtotal > 0;
console.log(`Is Checkout Ready?: ${isCheckoutReady}`);

const tax: number = subtotal * 0.19;
const total: number = subtotal + tax;
const pago: number = 500;
const cambio: number = pago - total;

console.log(`Subtotal: ${subtotal}`);
console.log(`Tax: ${tax}`);
console.log(`Total: ${total}`);
console.log(`Pago: ${pago}`);
console.log(`Cambio: ${cambio}`);
console.log(`Gracias por su compra, vuelva pronto!`);

const marketCodes: string[] = ["MX", "US", "CH", "JP", "SA"];
console.log(`MERCADOS: ${marketCodes.length} - Primero: ${marketCodes[0]}`);

//for es un bucle que se ejecuta un numero determinado de veces.
for (let i = 0; i < marketCodes.length; i++) {
    console.log(`Market ${i + 1}: ${marketCodes[i]}`);
}

//forEach es un bucle que se ejecuta una vez por cada elemento de un arreglo.
marketCodes.forEach((market) => {
    console.log(`Market: ${market}`);
});

//For const es un bucle que se ejecuta una vez por cada elemento de un arreglo, pero no permite modificar el arreglo.
for(const market of marketCodes){
    console.log(`Market: ${market}`);
}

//Tuplas: son arreglos de tamaño fijo, que pueden contener diferentes tipos de datos.

let httpResponse: [number, string, boolean] = [404, "Not Found", true];
let loginResults:[boolean, string] = [true, "Login Successful"];
console.log(`HTTP Response: ${httpResponse[0]} - ${httpResponse[1]}`);
console.log(`Login Result: passed-${loginResults[0]} - msg: ${loginResults[1]}`);

let httpResponses: [number, string][] = [
    [200, "OK"],
    [201, "Created"],
    [400, "Bad Request"],
    [401, "Unauthorized"],
    [404, "Not Found"],
    [500, "Internal Server Error"]
]

httpResponses.forEach(([code, message], index) => {
    console.log(`Case #${index + 1}: ${code} -> ${message}`);
});

let infoPersonal:[string, number, string, boolean] = ["Edson Cervera", 40, "Mexicali", true];
console.log(`Informacion Personal: Nombre: ${infoPersonal[0]}, Edad:${infoPersonal[1]}, Ciudad: ${infoPersonal[2]}, Casado: ${infoPersonal[3]}`);

let calificaciones: [string, number][] = [
    ["Edson", 100],
    ["Maria", 100],
    ["Gabby", 70],
    ["Antonio", 50]
]


calificaciones.forEach(([nombre, calificacion], index) => {
    console.log(`Estudiante #${index + 1}: ${nombre} -> ${calificacion}`);
})

let alumnos: [string, number[]][] = [
    ["Gabby", [70, 65, 60]],
    ["Antonio", [50, 45, 40]],
    ["Maria", [100, 100, 90]]
]

alumnos.forEach(([nombre, calificaciones], index) => {
    console.log(`Alumno #${index + 1}: ${nombre} -> Calificaciones: ${calificaciones.join(", ")}`);
})