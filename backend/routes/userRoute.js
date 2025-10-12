// import express from "express"
// import { logingUser, registerUser, getUserProfile } from '../controllers/UserController.js'
// import { protect } from "../middleware/authMiddleware.js";

// const userRouter = express.Router();
// // userRouter.post("/registerUser", registerUser);
// userRouter.post("/register", registerUser);
// userRouter.post("/login", logingUser);

// userRouter.get('/profile', protect, getUserProfile)

// export default  userRouter;

import express from "express";
import { loginUser, registerUser } from "../controllers/UserController.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

export default userRouter;
