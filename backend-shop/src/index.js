const express = require('express')
const dotenv = require('dotenv')
const mongoose  = require('mongoose')
const routes = require('./routes/index')
const cors = require('cors')
const cookieParser = require("cookie-parser")
const bodyParser = require('body-parser')

dotenv.config()

const app = express()
const port = process.env.PORT||3001

app.use(cors({origin:"http://localhost:5173",credentials:true}))
app.use(express.json({limit:'10mb'}))
app.use(express.urlencoded({ extended: true,limit:"10mb" }))
app.use(bodyParser.json())
app.use(cookieParser())

app.get('/',(req,res)=>{
    res.send("hello world")
})

routes(app)



mongoose.connect(`${process.env.MONGO}`)
    .then(()=>{
        console.log('server is connected')
    })
    .catch((err)=>{
        console.log(err)
    })

app.listen(port,()=>{
    console.log("server is runing at " + port)
})
