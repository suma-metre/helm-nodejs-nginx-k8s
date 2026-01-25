const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.json({ status: 'UP' });
});

app.get('/', (req, res) => {
  throw new Error('Intentional crash for debugging!');
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
