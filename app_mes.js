const params = new URLSearchParams(window.location.search);
const mes = Number(params.get("mes")); //Recupera el mes de la URL

const btnAgregar = document.getElementById("btnAgregar");
btnAgregar.addEventListener("click", function() {
     let nota = document.getElementById("nuevaNota").value;
      if(nota.trim() !== ""){
        let notasPorMes = JSON.parse(localStorage.getItem("notasPorMes")); //Recuperar el Array de LocalStorage.
         notasPorMes[mes-1] += 1; //Aumentar el contador.
         notasPorMes[mes-1] += 1; //Guardar el numero nuevo.
         localStorage.setItem("notasPorMes", JSON.stringify(notasPorMes));
      }
});