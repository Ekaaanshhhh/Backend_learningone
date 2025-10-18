const express = require('express')
require('dotenv').config();
const app = express()
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/t',(req,res)=>{
    res.send("Welcome to twitter");
})

app.get('/login',(req,res)=>{
    res.send('<h1>Login Page this is</h1>');
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}. http://localhost:${port}`);
})
