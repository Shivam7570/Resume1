import mongoose from "mongoose";

export const connectDB = ()=>{

    mongoose.connect("mongodb+srv://shivamrajpootshivam0_db_user:1eHHQDasdfAUpKC5@cluster0.yi8vft8.mongodb.net/Resume").then(()=>{console.log("DB connected")})
}


//username shivamrajpootshivam0_db_user
// password 1eHHQDasdfAUpKC5

//mongodb+srv://shivamrajpootshivam0_db_user:1eHHQDasdfAUpKC5@cluster0.yi8vft8.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0