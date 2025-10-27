import express from "express"
import cors from "cors"
import { connectDB } from "./config/config.js"


const app = express()

const PORT = 5000

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors())

connectDB()

app.listen(PORT, ()=>{
    console.log(`http://localhost:${PORT}`)
})