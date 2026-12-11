const express = require('express');
const app = express();

app.use(express.text({ type: '*/*' }));

app.use((req, res, next) => {
  console.log('\n---', new Date().toISOString(), req.method, req.originalUrl);
  if (req.body && typeof req.body === 'string' && req.body.length) {
    console.log(req.body);
  }
  next();
});

app.get('/iclock/cdata', (req, res) => {
  res.send(
    'GET OPTION FROM: ' + req.query.SN +
    '\nStamp=9999\nOpStamp=9999\nErrorDelay=30\nDelay=10\nTransInterval=1\nTransFlag=1111000000\nRealtime=1\nEncrypt=0\n'
  );
});

app.get('/iclock/getrequest', (req, res) => res.send('OK'));

app.use((req, res) => res.send('OK'));

app.listen(process.env.PORT || 8081, () => console.log('Receiver running'));