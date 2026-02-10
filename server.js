const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Função para validar CPF (simplificada)
function isValidCPF(cpf) {
  return /^\d{11}$/.test(cpf); // apenas checa se tem 11 dígitos numéricos
}

app.get('/users/:cpf', (req, res) => {
  const cpf = req.params.cpf;

  if (!isValidCPF(cpf)) {
    return res.status(404).json({ mensagem: "CPF inválido" });
  }

  // Escolhe aleatoriamente entre os dois status
  const statuses = [
    { status: "ABLE_TO_VOTE" },
    { status: "UNABLE_TO_VOTE" }
  ];
  const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

  return res.status(200).json(randomStatus);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});