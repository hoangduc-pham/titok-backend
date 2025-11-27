const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('TikTok backend OK');
});

// endpoint callback cho TikTok
app.get('/tiktok/callback', (req, res) => {
  const code = req.query.code;
  console.log('Received code from TikTok:', code);
  res.send('Received code, check server log');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
