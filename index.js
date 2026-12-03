const express = require("express")
const cors = require("cors")

require("dotenv").config()

require("./utils/db-connect.js")
const router = require("./routes/index.routes.js")

const app = express()
app.use(express.json()) // ye json data ko javascript object me convert krke deta hai


// cors wala code ham backend me likhte hai
// cors ka code app.use() ke ander as a middleware inject krte hai taki ye cors ka code pure express application me apply ho jae

app.use(cors({
    origin: "http://localhost:4000",  // yaha per frontend ka url dena hai taki frontend ko cors permission allow ho ske
    credentials: true
}))

const PORT = process.env.PORT || 8000

app.use("/api", router)
app.get("/", (req, res)=>{
    
    res.json({
        message: "backend successfully"
    })

})

app.listen(PORT, ()=>{
    console.log("server is running at the port of 8000")
})

