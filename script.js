function mostrarMensagem() {
    alert("Cuide de sua alimentação e estará, também, cuidando do meio ambiente.");
  }
  
  /* CONTADOR ANIMADO */
  
  let numero = document.getElementById("numero");
  
  let contador = 0;
  
  let intervalo = setInterval(() => {
  
    contador += 10;
  
    numero.innerHTML = contador;
  
    if (contador >= 1000) {
      clearInterval(intervalo);
    }
  
  }, 30);