import validator from "validator"
import User from "../models/user.model.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const createToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET_TOKEN)
}

// Router for Login
const loginUser = async(req, res) => {

    try {
        const {email, password} = req.body
    const user = await User.findOne({email})

    if (!user) {
        return res.json({success: false, message: "User doesn't exists"})
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (isMatch) {
        const token = createToken(user._id)
        res.json({success: true, token})
    }
    else {
        res.json({success: false, message: "Invalid credentials"})
    }

    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message})
    }
}


// Router for register

const registerUser = async(req, res) => {
    try {
        const {name, email, password} = req.body
        const Userexists = await User.findOne({email})

        if (Userexists) {
            return res.json({success: false, message: 'User already exists'})
        } 

        // validating email format & strong password

        if (!validator.isEmail(email)) {
            return res.json({success: false, message: 'please enter a valid email'})
        }

        if (password.length < 8) {
            return res.json({success: false, message: 'please enter a strong password'})
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        })

        const user = await newUser.save()

        const token = createToken(user._id)
        res.json({success:true, token})

    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
    }
}

// Route for admin login

const adminLogin = async(req, res) => {
    try {
        const {email, password} = req.body
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(email+password, process.env.JWT_SECRET_TOKEN)
            res.json({success:true, token})
        } else{
            res.json({success:false, message: "Invalid credentials"})
        }
    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message})
    }
}


export {loginUser, registerUser, adminLogin}