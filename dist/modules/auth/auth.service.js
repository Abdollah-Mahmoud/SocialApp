"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_model_1 = __importDefault(require("../user/user.model"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class AuthenticationService {
    constructor() { }
    signup = async (req, res) => {
        try {
            const { username, email, password } = req.body;
            const existingUser = await user_model_1.default.findOne({ email });
            if (existingUser) {
                return res.status(400).json({ message: "Email already in use" });
            }
            const hashedPassword = await bcryptjs_1.default.hash(password, 10);
            const user = await user_model_1.default.create({
                username,
                email,
                password: hashedPassword,
            });
            const userObj = user.toObject();
            const { password: _, ...userWithoutPassword } = userObj;
            const token = jsonwebtoken_1.default.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });
            return res.status(201).json({
                message: "Signup successful",
                data: { ...userWithoutPassword, token },
            });
        }
        catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    };
    login = async (req, res) => {
        try {
            const { email, password } = req.body;
            const user = await user_model_1.default.findOne({ email });
            if (!user) {
                return res.status(400).json({ message: "Invalid credentials" });
            }
            const isMatch = await bcryptjs_1.default.compare(password, user.password);
            if (!isMatch) {
                return res.status(400).json({ message: "Invalid credentials" });
            }
            const userObj = user.toObject();
            const { password: _, ...userWithoutPassword } = userObj;
            const token = jsonwebtoken_1.default.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });
            return res.json({
                message: "Login successful",
                data: { ...userWithoutPassword, token },
            });
        }
        catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    };
}
exports.default = new AuthenticationService();
