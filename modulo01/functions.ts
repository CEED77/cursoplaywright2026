const VALID_USER = "Admin";
const VALID_PASS = "test123";

function login(username: string, password: string): boolean{
    if(username === VALID_USER && password === VALID_PASS){
        console.log(`Login successful for user: ${username}`);
        return true;
    } else {
        console.log(`Login failed for user: ${username}`);
        return false;
    }
} 

//Opcion 2 Ternary operator: que es una forma de escribir un if else en una sola linea
function loginTernary(username: string, password: string): boolean{
    const isSuccess = username === VALID_USER && password === VALID_PASS;
    console.log(isSuccess ? `Ternary successful for user: ${username}` : `Ternary failed for user: ${username}`);
    return isSuccess;
}

//Opcion 3 Erlyer return: que es una forma de escribir un if else en una sola linea
function loginEarlyReturn(username: string, password: string): boolean{
    if(username !== VALID_USER || password !== VALID_PASS){
        console.log(`Early return failed for user: ${username}`);
        return false;
    }
    console.log(`Early return successful for user: ${username}`);
    return true;
}

//Opcion 4 Guard clause: que es una forma de escribir un if else en una sola linea
function loginGuardClause(username: string, password: string): boolean{
    if(username !== VALID_USER){
        console.log("Invalid username");
        return false;
    }
    if(password !== VALID_PASS){
        console.log("Invalid password");
        return false;
    }
    console.log(`Login Guard successful for user: ${username}`);
    return true;
}


const loginDemo = login("Admin1", "test123");
const loginTernaryDemo = loginTernary("Admin", "test123");
const loginEarlyDemo = loginEarlyReturn("Admin1", "test123");
const loginGuardDemo = loginGuardClause("Admin", "test123");

console.log(`Login Demo Result: ${loginDemo}`);
console.log(`Login Ternary Demo Result: ${loginTernaryDemo}`);
console.log(`Login Early Return Demo Result: ${loginEarlyDemo}`);
console.log(`Login Guard Clause Demo Result: ${loginGuardDemo}`);