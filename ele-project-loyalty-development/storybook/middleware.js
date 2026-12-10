const { createProxyMiddleware } = require('http-proxy-middleware');
const express = require('express');
const app = express();
const router = require('@euf/ele-loyalty/lib/router/slp-offers-router');

app.use(router);

module.exports = function (app) {

  const middleware = createProxyMiddleware({
    target: 'http://localhost:3010',
    changeOrigin: true,
    secure: true,
    query: (req) => {
      return {
       ...req.query
      }
    }
  })


  app.use('/rewards/common/api/', middleware);
  app.use('/rewards/session/api/', middleware);
};

