import type { Request, Response } from "express";
import type { IsignupBodeyInputsDto } from "./auth.dto";
import User from "../user/user.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

class AuthenticationService {
  constructor() {}

  // ================= Signup ================================
  signup = async (req: Request, res: Response): Promise<Response> => {
    try {
      const { username, email, password }: IsignupBodeyInputsDto = req.body;

      // check email exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: "Email already in use" });
      }

      // hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // create user
      const user = await User.create({
        username,
        email,
        password: hashedPassword,
      });

      // remove password 
      const userObj = user.toObject();
      const { password: _, ...userWithoutPassword } = userObj;

      // generate jwt
      const token = jwt.sign(
        { id: user._id, email: user.email },
        process.env.JWT_SECRET as string,
        { expiresIn: "1h" }
      );

      return res.status(201).json({
        message: "Signup successful",
        data: { ...userWithoutPassword, token },
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal server error" });
    }
  };

  // ================= Login ==============================
  login = async (req: Request, res: Response): Promise<Response> => {
    try {
      const { email, password } = req.body;

      // find user by email
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: "Invalid credentials" });
      }

      // check password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ message: "Invalid credentials" });
      }

      // remove password
      const userObj = user.toObject();
      const { password: _, ...userWithoutPassword } = userObj;

      // generate jwt
      const token = jwt.sign(
        { id: user._id, email: user.email },
        process.env.JWT_SECRET as string,
        { expiresIn: "1h" }
      );

      return res.json({
        message: "Login successful",
        data: { ...userWithoutPassword, token },
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal server error" });
    }
  };
}

export default new AuthenticationService();
