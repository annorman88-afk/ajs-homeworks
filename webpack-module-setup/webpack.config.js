// webpack.config.js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
  // Точка входа Webpack
  entry: './src/js/index.js',

  // Выходные файлы
  output: {
    path: path.resolve(__dirname, 'dist'), // Собирать в папку 'dist'
    filename: 'bundle.js',
    publicPath: '/', // Для корректной работы dev server
    clean: true, // Очищать папку dist перед каждой сборкой
  },

  // Правила для загрузчиков (loaders)
  module: {
    rules: [
      {
        test: /\.css$/, // Обрабатываем .css файлы
        use: [
          MiniCssExtractPlugin.loader, // Извлекает CSS в отдельный файл
          'css-loader', // Обрабатывает импорты CSS
        ],
      },
      // Здесь можно добавить другие правила, например, для Babel (js)
    ],
  },

  // Плагины
  plugins: [
    // Генерирует index.html на основе шаблона
    new HtmlWebpackPlugin({
      template: './index.html', // Путь к шаблону
      filename: 'index.html',
      inject: 'body',
    }),
    // Извлекает CSS в отдельный файл
    new MiniCssExtractPlugin({
      filename: 'styles.css',
    }),
  ],

  // Настройки сервера для разработки
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    open: true, // Открывать браузер автоматически
    port: 8080,
    historyApiFallback: true,
  },

  // Режим сборки: 'development' или 'production'
  mode: 'development',
};