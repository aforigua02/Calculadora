const botones = document.querySelectorAll("button")
let operation = "";
let operacionTerminada = false
let resultado = 0;
botones.forEach(boton =>{
    boton.addEventListener("click",()=>{
        let display = document.getElementById("result")
        if(boton.textContent==="="){
            resultado = eval(operation);
            display.textContent = resultado
            operacionTerminada = true
            operation = resultado.toString();
        }else if(boton.textContent=="AC"){
            operation="";
            resultado = 0;
            document.getElementById("result").innerHTML=operation
            operacionTerminada = true
        }
        else{
            if(operacionTerminada == true && !isNaN(boton.textContent)){
                operation = boton.value;
                operacionTerminada = false
            }
            else{
                operation += boton.value;
                operacionTerminada = false;
            }
            display.innerText = operation
        }
    })
})

