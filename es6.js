let auto={
    marca:"audi",
    modello:"A4",
    anno:"1994"
}

console.log(auto.marca+" "+auto.anno);

function descrivi()
{
    console.log("quest'auto è una "+auto.marca+" "+auto.modello+" del "+auto.anno);
}

let desc=descrivi();
console.log(desc);