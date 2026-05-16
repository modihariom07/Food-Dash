import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"


// 🔹 ================== TOKEN FUNCTION ==================
// This function creates JWT token using user id
// Token is used for authentication (login session)
const createToken = (id) => {
    return jwt.sign(
        { id },                     // payload (user id)
        process.env.JWT_SECRET,    // secret key
        { expiresIn: "1d" }        // token expiry (optional but recommended)
    )
}



// 🔹 ================== LOGIN USER ==================
const loginUser = async (req, res) => {

    // Get data from frontend
    // User can login using username OR email OR mobile
    const { username, password } = req.body;

    try {
        // 🔍 Find user in DB using multiple fields
        const user = await userModel.findOne({
            
            // $or = MongoDB operator- Match ANY ONE of these conditions”
            $or: [  
                { username: username },
                { email: username },
                { mobile: username }
            ]
        });

        // ❌ If user not found
        if (!user) {
            return res.json({
                success: false,
                message: "User doesn't exist"
            });
        }

        // 🔐 Compare entered password with hashed password in DB
        const isMatch = await bcrypt.compare(password, user.password);

        // ❌ If password is wrong
        if (!isMatch) {
            return res.json({
                success: false,
                message: "Invalid credentials"
            });
        }

        // ✅ If login successful → create token
        const token = createToken(user._id);

        // Send token to frontend
        res.json({
            success: true,
            token
        });

    } catch (error) {
        console.log(error);

        res.json({
            success: false,
            message: "Error logging in"
        });
    }
}



// 🔹 ================== REGISTER USER ==================
const registerUser = async (req, res) => {

    // Get user data from frontend
    const { fullname, username, password, email, mobile } = req.body;

    try {
        // 🔍 Check if email already exists
        const existEmail = await userModel.findOne({ email });
        if (existEmail) {
            return res.json({
                success: false,
                message: "Email already exists"
            });
        }

        // 🔍 Check if username already exists
        const existUsername = await userModel.findOne({ username });
        if (existUsername) {
            return res.json({
                success: false,
                message: "Username is already taken"
            });
        }

        // 🔍 Check if mobile already exists
        const existMobile = await userModel.findOne({ mobile });
        if (existMobile) {
            return res.json({
                success: false,
                message: "Mobile number already registered"
            });
        }

        // 📧 Validate email format
        if (!validator.isEmail(email)) {
            return res.json({
                success: false,
                message: "Please enter a valid email"
            });
        }

        // 🔑 Validate password strength
        if (password.length < 8) {
            return res.json({
                success: false,
                message: "Please enter a strong password"
            });
        }

        // 🔐 Hash password before saving (VERY IMPORTANT)
        const hashPassword = await bcrypt.hash(password, 10);

        // 💾 Save user in database
        const user = await userModel.create({
            fullname,
            username,
            email,
            mobile,
            password: hashPassword
        });

        // 🎟️ Generate token after successful registration
        const token = createToken(user._id);

        // Send response
        res.json({
            success: true,
            token
        });

    } catch (error) {
        console.log(error);

        res.json({
            success: false,
            message: "Error registering user"
        });
    }
}


// Export functions
export { loginUser, registerUser }