import User from "../models/User.js";
import bcrypt from "bcryptjs";

// Combined AUTH controller
export const authUser = async (req, res) => {
  try {
    const { action, username, email, password } = req.body;

    if (!action || !email || !password) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // ---------------------------
    // SIGNUP (Register new user)
    // ---------------------------
    if (action === "signup") {
      // check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ error: "Email already registered" });
      }

      // hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // create user
      const newUser = new User({ username, email, password: hashedPassword });
      await newUser.save();

      return res.status(201).json({ message: "User registered successfully" });
    }

    // ---------------------------
    // LOGIN (Authenticate user)
    // ---------------------------
    if (action === "login") {
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ error: "Invalid email or password" });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ error: "Invalid email or password" });
      }

      return res.status(200).json({
        message: "Login successful",
        username: user.username,
      });
    }

    // Invalid action
    res.status(400).json({ error: "Invalid action type" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
