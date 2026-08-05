module.exports = {
  apps: [
    {
      name: "generador-recibos",
      script: "./server.js",

      cwd: "/var/www/generador-recibos",

      instances: 1,
      exec_mode: "fork",

      autorestart: true,

      watch: false,

      max_memory_restart: "200M",

      env: {
        NODE_ENV: "production",
        PORT: 3050
      }
    }
  ]
};
