let btnadd = document.getElementById("add")
let res = document.querySelector(".result")
btnadd.addEventListener("click", function(){
    let num1 = document.getElementById("number1").value
    let num2 = document.getElementById("number2").value
    let c = parseInt(num1) + parseInt(num2)
    res.innerHTML = "The answer is <b>" + c + "</b>"
});
let btnsubtract = document.getElementById("subtract")
 btnsubtract.addEventListener("click", function(){
    let num1 = document.getElementById("number1").value
    let num2 = document.getElementById("number2").value
    let d = parseInt(num1) - parseInt(num2)
    res.innerHTML = "The answer is <b>" + d + "</b>"
});
let btnmultiply = document.getElementById("multiply")
 btnmultiply.addEventListener("click", function(){
    let num1 = document.getElementById("number1").value
    let num2 = document.getElementById("number2").value
    let e = parseInt(num1) * parseInt(num2)
    res.innerHTML = "The answer is <b>" + e + "</b>"
});
let btndivide = document.getElementById("divide")
 btndivide.addEventListener("click", function(){
    let num1 = document.getElementById("number1").value
    let num2 = document.getElementById("number2").value
    let f = parseInt(num1) / parseInt(num2)
    res.innerHTML = "The answer is <b>" + f + "</b>"
 });


let btnsi = document.getElementById("si")
let ans = document.querySelector(".ans")
 btnsi.addEventListener("click", function(){
    let pr = document.getElementById("Principal").value
    let rt = document.getElementById("Rate").value
    let ti = document.getElementById("Time").value
    let sians = parseInt(pr) * parseInt(rt) * parseInt(ti) / 100
    
    ans.innerHTML = "The simple interest is <b>" + sians + "</b>" 
});

let bmic = document.getElementById("BMI")
let bmians = document.querySelector(".bans")
 bmic.addEventListener("click", function(){
    let we = document.getElementById("weight").value
    let he = document.getElementById("height").value
    let b1 = parseInt(we) / parseInt(he*he)

    bmians.innerHTML = "Your BMI is <b>" + b1 + "</b>"

});

let favmusicdiplay = document.getElementById("musicarr")
let favmusic = ["One dance", "Cardigan", "New drop", "Popular", "Which one"];
favmusicdiplay.innerHTML = favmusic

console.log(favmusic)

