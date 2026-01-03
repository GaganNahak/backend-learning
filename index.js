const express=require('express')
require('dotenv').config()
const app=express()
const port=3000

app.get('/',(req,res)=>{
    res.send("Hello world")
})

app.get('/twiter',(req,res)=>{
    res.send("Gagan Nahak")
})
app.get('/login',(req,res)=>{
    res.send('<h1>Login please</h1>')
})

app.listen(process.env.PORT,()=>{
    console.log(`Server listening ${process.env.PORT}`);
    
})