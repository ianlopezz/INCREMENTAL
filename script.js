let clickerButton = document.getElementById("clickerButton")
let clickerDisplay = document.getElementById("clickerDisplay")

let upgradeClicker = document.getElementById("upgradeClicker")

let autoClicker = document.getElementById("autoClicker")

let x = 0

let multiplicador = 1

let multiplicadorCosto= 25

let autoclickers= 0 

let autoclickerCosto= 15

// FUNCIONES //


function displayClickerQuant(){ // contador de cuantos X tienes//

    clickerDisplay.innerText = "tienes"+ x + "x"

}

clickerButton.addEventListener("click",function(){
x+=multiplicador
displayClickerQuant()
console.log(x)

})

upgradeClicker.addEventListener('click', function(){
if (x>=multiplicadorCosto){
x-=multiplicadorCosto 
multiplicadorCosto*1.3
multiplicador++
displayClickerQuant()
upgradeClicker.innerText = "Mejora x por" + multiplicadorCosto+ "x"

}
else{
    alert("no tienes suficientes x.")
}

})     

autoClicker.addEventListener('click', function(){
if (x>=multiplicadorCosto){
x-=multiplicadorCosto 
multiplicadorCosto*1.25
multiplicador++
displayClickerQuant()
autoClicker++
displayClickerQuant()
autoClicker.innerText= "compra autoclicker por "+ autoclickerCosto+"x."
}
})


setInterval(function(){
x+=autoclickers*0.1
displayClickerQuant()


},1000/6)