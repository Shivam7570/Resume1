import express from 'express'
const app = express()
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import { connectDB } from "./config/db.js";
import { registerUser } from './controllers/UserController.js';
import userRouter from './routes/userRoute.js';
const port = 3000
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());
connectDB()
app.use("/api/auth", userRouter );


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
