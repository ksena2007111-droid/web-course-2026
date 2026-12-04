const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use('/categories', require('./routes/categories'));
app.use('/transactions', require('./routes/transactions'));

// Некорректный JSON в теле и прочие необработанные ошибки
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ error: status === 400 ? 'Некорректный JSON' : 'Внутренняя ошибка сервера' });
});

app.listen(PORT, () => console.log(`Сервер запущен: http://localhost:${PORT}`));
