module.exports = {
  apps: [
    {
      name: "carbonclean-backend",
      script: "index.js",
      ignore_watch: ["node_modules"],
      max_memory_restart: "1G",
      max_restarts: 10,
      error_file: "err.log",
      out_file: "out.log",
      log_file: "combined.log",
      time: true,
      env: {
        NODE_ENV: "production",
        SOCKET_PORT: 5077,
      },
      // env_production: {
      //   NODE_ENV: "production",
      //   SOCKET_PORT: 5077,
      // },
    },
  ],
};
