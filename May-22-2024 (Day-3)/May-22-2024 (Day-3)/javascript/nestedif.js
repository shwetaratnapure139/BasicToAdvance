let num1 = parseInt(prompt("Enter first number"));
let num2 = parseInt(prompt("Enter second number"));
let num3 = parseInt(prompt("Enter third number"));

if(num1 > num2){
    if(num1 > num3){
        console.log("The greatest number is "+num1);
    }
    else{
        console.log("The greatest number is "+num3);
    }
}
else{
    if(num2 > num3){
        console.log("The greatest number is "+num2);
    }
    else{
        console.log("The greatest number is "+num3);
    }
}
