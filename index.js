const express = require('express'); const app = express();
const refreshdata = require('./refresh.js');
const fs = require("fs");

setInterval(refreshdata, 300000);

app.get('/', (req, res) => { res.sendFile('/home/runner/coc/website/index.html') });
app.get('/font.ttf', (req, res) => { res.sendFile('/home/runner/coc/font.ttf') });
app.get('/data', (req, res) => { res.sendFile('/home/runner/coc/database/data.json') });
app.get('/oldcontribution', (req, res) => { res.sendFile('/home/runner/coc/database/oldcontribution.json') });
app.listen(3000, () => { console.log('server started') });