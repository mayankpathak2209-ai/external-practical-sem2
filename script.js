function findLargest() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let c = Number(document.getElementById("num3").value);
    let d = Number(document.getElementById("num4").value);
    let e = Number(document.getElementById("num5").value);

    let largest;

    if (a >= b && a >= c && a >= d && a >= e) {
        largest = a;
    }
    else if (b >= a && b >= c && b >= d && b >= e) {
        largest = b;
    }
    else if (c >= a && c >= b && c >= d && c >= e) {
        largest = c;
    }
    else if (d >= a && d >= b && d >= c && d >= e) {
        largest = d;
    }
    else {
        largest = e;
    }

    document.getElementById("result").innerHTML =
        "Largest Number = " + largest;
}