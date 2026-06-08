const { default: mongoose } = require("mongoose")

exports.connectDB = async()=>{
    try{
        const db =await mongoose.connect(process.env.MONGO_URI)
        console.log(`the db is connect with ${db.connection.host}`.bgRed)
    }catch(error){
         console.log("DATABASE ERROR:");
        await mongoose.disconnect()
        process.exit(1) 
    }
}