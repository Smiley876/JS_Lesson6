function myFunction() 
{
    document.getElementById("demo").innerHTML = 
    document.getElementById("result").firstChild.nodeValue;

    document.getElementById("demo2").innerHTML = 
    document.getElementById("result").childNodes[0].nodeValue;
}