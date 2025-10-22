// // routes/auth.js
// import express from "express";
// import User from "../models/User.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// const router = express.Router();

// // Login
// router.post("/login", async (req, res) => {
//     const { email, password } = req.body;
//     try {
//     const user = await User.findOne({ email });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

//     const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
//         expiresIn: "1d",
//     });

//     res.status(200).json({ user: { email: user.email, role: user.role }, token });
//     } catch (err) {
//     res.status(500).json({ message: err.message });
//     }
// });

// export default router;
