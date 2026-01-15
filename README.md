# Despliegue en VPS — GeneradorRecibos

Archivos añadidos para desplegar en un VPS:

- `server.js`: servidor Express que sirve los archivos estáticos.
- `package.json`: dependencias y scripts.
- `ecosystem.config.js`: configuración opcional para PM2.

Pasos rápidos (Ubuntu/Debian):

1. Clonar el repositorio en el VPS.

```
git clone <tu-repo> && cd GeneradorRecibos
```

2. Instalar Node.js y npm (ejemplo con NodeSource):

```
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs build-essential
```

3. Instalar dependencias y ejecutar:

```
npm install
npm start
```

Usar PM2 (recomendado para producción):

```
sudo npm install -g pm2
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

Ejemplo de `systemd` unit (alternativa a PM2):

```
[Unit]
Description=GeneradorRecibos
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/GeneradorRecibos
ExecStart=/usr/bin/node /path/to/GeneradorRecibos/server.js
Restart=always

[Install]
WantedBy=multi-user.target
```

Recomendación final: colocar un proxy inverso (nginx) frente a la app para SSL y manejo de tráfico.
