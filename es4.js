function saluta(){
    alert("ciaoooo")
}
//
function somma(){
    let a=Number(document.getElementById("a").value);
    let b=Number(document.getElementById("b").value);
    return a+b;
}

function rissomma(){
    alert("il risultato è "+somma());
}
//
function moltiplica(){
    let a=Number(document.getElementById("a").value);
    let b=Number(document.getElementById("b").value);
    return a*b;
}
function rismul(){
    alert("il risultato è "+moltiplica());
}
//
function isPari(){
    let numero=Number(document.getElementById("numero").value);
    if(numero%2==0)
    {
        alert("il numero è pari");
    }
    else{
        alert("il numero è dispari");
    }
}
//
function quadrato(){
    let numero=Number(document.getElementById("numero").value);
    alert("il quadrato è "+(numero*numero))
}
//
function presentati(){
    let nome=document.getElementById("nome").value;
    let eta=Number(document.getElementById("eta").value);
    alert("Ciao, mi chiamo "+nome+" e ho "+eta+" anni");
}