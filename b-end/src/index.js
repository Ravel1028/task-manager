require("dotenv").config({
    path:'.env'
})
require("colors")
const app =require("./app");
const { connectDB } = require("./db.config");
const port = process.env.PORT || 1234

console.log("MONGO_URI =", process.env.MONGO_URI);


connectDB()


app.listen(port,() =>{
    console.log(`the app is listen at http://localhost:${port}`.bgBlue);
})