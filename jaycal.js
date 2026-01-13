const prompt = require("prompt-sync")();
//const prompt =requuire("prompt-sync")();
function calculator(){
    console.log('morgakj calculator');
    console.log('+ - * /');
    let num1 =parseFloat(prompt("enter the first number:"))
    let operator =prompt(" enter the operator(+ - * / %):")
    let num2 =parseFloat(prompt("enter the second number:"))


    if (operator === "+"){
        result = num1 + num2;
    }
    else if(operator === "*"){
        result =num1 * num2;
    }
    else if (operator === "-"){
        result = num1 -num2;

    }
    else if( operator === "%"){
        result = num1 % num2;
    }
    else if(operator === "/"){
        if (num2 !==0){
            result = num1 / num2;

        }
        else{
            result = "Error! Division by zero.";
        }
    }
    else{
        result = "invalid operator";
    }
    console.log("the result =" + result + "");

}
calculator()