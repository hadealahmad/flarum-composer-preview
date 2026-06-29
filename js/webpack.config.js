const config = require('flarum-webpack-config');
const path = require('path');

const baseConfig = config({
  useTypeScript: true
});

baseConfig.output.path = path.resolve(__dirname, '../assets');

module.exports = baseConfig;
