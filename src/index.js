const app = require('./app');

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`sample-js-ci-cd listening on port ${port}`);
});