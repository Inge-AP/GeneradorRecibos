const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3050;

// Oculta el encabezado X-Powered-By
app.disable("x-powered-by");

// Servir archivos estáticos con caché
app.use(
  express.static(__dirname, {
    etag: true,
    lastModified: true,
    maxAge: "30d",
    immutable: true,
  })
);

// Ruta principal
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(port, () => {
  console.log(`Servidor iniciado en el puerto ${port}`);
});
