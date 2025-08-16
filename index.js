require('dotenv').config()
//ye seedha net se uthaya h  
const express = require('express')
//import express form express , ye bhi use kr skte h 
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})// "/" is reqiest pr response denge jo likha hua and get is the way we are calling it
app.get('/twitter', (req, res) => {
    res.send('aditya!')
  })// (req, res) this is the callback function

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
