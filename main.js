let num1 = document.getElementById("num1").innerText;
let num2 = document.getElementById("num2").innerText;

function addNumbers() 
{
    let sum = parseInt(num1) + parseInt(num2);
    document.getElementById("results").innerHTML = "Sum: " + sum;
}