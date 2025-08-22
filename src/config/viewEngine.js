import express from 'express';

let configViewEngine = (app) => {
  app.use(express.static('./src/public'));
  // Set up the view engine
  app.set('view engine', 'ejs');
  app.set('views', './src/views');

}
module.exports = configViewEngine;