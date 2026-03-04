function ConcatFunction() {

    let concat1 = document.getElementById("concat1").value;
    let concat2 = document.getElementById("concat2").value;

    result = concat1 + concat2;

    console.log("Resultado concatenación = " + result);
    document.getElementById("concat-output").innerHTML = result;

}

function LongFunction() {

    let cadena_long = document.getElementById("long").value;

    result = cadena_long.length;

    console.log("Longitud de cadena = " + result);
    document.getElementById("long-output").innerHTML = result;
}

function RempFunction() {

    let remp_cadena = document.getElementById("remp").value;

    let subremp1 = document.getElementById("subremp1").value;
    let subremp2 = document.getElementById("subremp2").value;

    result = remp_cadena.replace(subremp1, subremp2);

    console.log("Resultado reemplazo = " + result);
    document.getElementById("remp-output").innerHTML = result;

}

function DividFunction() {

    let divid1 = document.getElementById("divid1").value;
    let divid2 = document.getElementById("divid2").value;

    result = divid1.split(divid2);

    console.log("Resultado division = " + result);
    document.getElementById("divid-output").innerHTML = result;
}