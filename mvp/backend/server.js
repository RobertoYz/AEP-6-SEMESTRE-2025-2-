const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

const MONGO_URI = 'mongodb://localhost:27017/devplanner';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB conectado com sucesso!'))
  .catch(err => console.error('Falha na conexão com MongoDB:', err));

app.use('/api', require('./routes/api'));

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'adm' && password === '123') {
    res.json({ success: true, message: 'Login bem-sucedido' });
  } else {
    res.status(401).json({ success: false, message: 'Login ou senha inválidos' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor backend rodando na porta ${PORT}`);
});