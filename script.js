document.getElementById('calc-form').addEventListener('submit', function(e){
  e.preventDefault();
  const nota = parseFloat(document.getElementById('nota').value);
  const resultado = document.getElementById('resultado');
  
  if(isNaN(nota) || nota < 0 || nota > 10){
    resultado.textContent = 'Por favor, digite uma nota válida entre 0 e 10.';
    resultado.style.color = 'yellow';
    return;
  }
  
  let conceito = '';
  if(nota >= 9) conceito = 'A';
  else if(nota >= 7) conceito = 'B';
  else if(nota >= 5) conceito = 'C';
  else conceito = 'D';
  
  resultado.textContent = `Sua nota: ${nota.toFixed(1)} → Conceito: ${conceito}`;
  resultado.style.color = '#fff';
});