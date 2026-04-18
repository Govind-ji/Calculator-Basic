function calculate() {
let num1=document.getElementById("num1");
let num2=document.getElementById("num2");
let result=document.getElementById("result");
let operator=document.getElementById("operator");
if(operator.value=="+"){
    result.innerText=Number(num1.value)+Number(num2.value);
}
else if(operator.value=="-"){
    result.innerText=Number(num1.value)-Number(num2.value);
}
else if(operator.value=="*"){
    result.innerText=Number(num1.value)*Number(num2.value);
}
else if(operator.value=="/"){
    result.innerText=Number(num1.value)/Number(num2.value);
}
    setTimeout(function() {
        resetResult();
    }, 3000);
}

function resetResult() {
    let result = document.getElementById("result");
    result.innerText = "Result will appear here";
}