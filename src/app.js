const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'Hello from sample-js-ci-cd!' });
});

app.get('/health', (req, res) => {
  res.send('OK');
});

module.exports = app;