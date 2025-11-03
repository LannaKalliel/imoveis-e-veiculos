function simular() {
  const valor = Number(document.getElementById('valor').value);
  const parcelas = Number(document.getElementById('parcelas').value);
  const tipo = document.getElementById('tipo').value;
  if(!valor || !parcelas) {
    document.getElementById('resultado').innerText = 'Preencha todos os campos!';
    return;
  }
  const taxa = 0.008;
  const parcela = valor * (1 + taxa*parcelas) / parcelas;
  document.getElementById('resultado').innerText = `Valor aproximado da parcela de ${tipo}: R$ ${parcela.toFixed(2)}`;
}