function abrirMes(mes){
    window.location.href = "mes.html?mes=" + mes;
}

let notasPorMes = JSON.parse(localStorage.getItem("notasPorMes")) || Array(12).fill(0); //Leer notas desde el LocalStorage

for(let i = 1; i <= 12; i++){
    document.querySelector("#contador-" + i).textContent = i;
}

// Guardarlo en localStorage si aún no existe
if(!localStorage.getItem("notasPorMes")){
    localStorage.setItem("notasPorMes", JSON.stringify(notasPorMes));
}