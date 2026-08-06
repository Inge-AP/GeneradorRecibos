const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3050;

app.disable("x-powered-by");

app.use(
  express.static(__dirname, {
    etag: true,
    lastModified: true,
    maxAge: "30d",
    immutable: true.
  })
);

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
  console.log(`http://localhost:${port}`)
});
