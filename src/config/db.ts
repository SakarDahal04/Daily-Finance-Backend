import mongoose from "mongoose"

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI as string)
        console.log("Database Connected")
    }catch(err) {
        console.error('Mongo connection failed', err)
        
    }
}

export default connectDB;