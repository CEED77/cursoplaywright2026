export const isSuccessCode = (code: number): boolean => code >= 200 && code < 300; //retorno implicito

console.log(`200 is Success : ${isSuccessCode(200)}`);


// retorno explicito
const getStatusMesssage = (code:number): string => {
      if(code >= 200 && code < 300){
        return "Success";
      }

     if(code >= 400 && code < 500){ 
           return "Client Error";
     }
     
     if(code >= 500){
        return "Server Error";
     }

     return "Other Status";

}

     console.log(getStatusMesssage(200));
     console.log(getStatusMesssage(500));
     console.log(getStatusMesssage(1));