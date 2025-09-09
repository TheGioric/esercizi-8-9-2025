let n1=Number(prompt("inserisci un numero"));
let n2=Number(prompt("inserisci un altro numero"));

let s=n1+n2;
alert("la somma è "+s)
let nomi=["mario","merluzzo","matano"]
for(let i=0;i<nomi.length;i++){
    alert("ciao "+nomi[i]);
}
let studente={
    nome:"mario",
    voto:"28"
}

alert(studente.nome+" ha preso "+studente.voto);

function maiusc(){
    let parola=prompt("inserisci una parola e la ripeto");
    alert(parola.toUpperCase);
}
for(let i=1;i<=10;i++){
    alert(i*i);
}