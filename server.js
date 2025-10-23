const express = require('express')
const jwt = require('jsonwebtoken')
const connectDB = require("./config/db")
require("dotenv").config()
const cors = require('cors')
const authRoutes = require("./Routes/authRoutes")


connectDB()

const app = express()

app.use(cors())
app.use(express.json());


//routes
app.use('/api/auth', authRoutes)

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API is running'
    })
})


// //Blog post routes
// app.use('/api/posts', postRoutes);


app.listen(process.env.PORT, () => console.log(
    `Server running on http://localhost:${process.env.PORT}`
))