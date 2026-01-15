module.exports = {
  apps: [
    {
      name: 'generador-recibos',
      script: 'server.js',
      instances: 1,
      autorestart: true,
      env: {
        NODE_ENV: 'production',
        PORT: 3000
      }
    }
  ]
};
