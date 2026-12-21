const { defineConfig } = require("@vue/cli-service");
module.exports = defineConfig({
  transpileDependencies: true,
  // the backend (spring boot) already runs on port 8080
  devServer: {
    port: 3000,
    proxy: {
      "/api": { target: "http://localhost:8080", pathRewrite: { "^/api": "" } },
    },
  },
});
