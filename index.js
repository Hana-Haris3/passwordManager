const express=require('express')
const app=express()
require("dotenv").config()
const connectdb = require('./config/db')

app.set('view engine','ejs')
app.set('views','views')
app.use(express.urlencoded({ extended: true }))

const homeRoute=require('./routers/home')
app.use('/home',homeRoute)

app.use((req, res) => {
    res.status(404).render('error')
})
app.listen(3001,()=>{
    console.log('app started...')
    connectdb()
})