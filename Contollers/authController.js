const jwt = require('jsonwebtoken')
const bcrypt = require("bcryptjs")
const User = require("../Models/userModel")


//Generating jwt token
const generateToken = (id) => {
    return jwt.sign({id},
        process.env.anewsecret, {expiresIn: "2d"})
}

// const token =jwt.sign({
//     id: user._id}, "anewsecret", {expiresIn: "2d"})

//Registering User
const registeringUser = async (req, res) => {

    try {
        const {name, email, password} = req.body

        if(!name || !email || !password)
            return res.status(400).json({
                success:false,
                message:"Please fill all field"
            });

        //check if user exist
        let userExists = await User.findOne({email});
        if ( userExists) {
            return res.status(400).json({
                success:false,
                message: "User already exists"
            })
        }

        //Hash passworod
        const  salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        //Create user
        const user = await User({name, email, password:hashedPassword}).save()

        res.status(201).json({
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user.id),
        })

    } 
    catch (error) {
        res.status(500).json({
            success:false,
            message: error.message
        });
    }
}

//Login user
const loginUser = async (req, res) => {

    try {
         const { email, password } = req.body;

        const user = await User.findOne({ email});

        if (user && ( await bcrypt.compare(password, user.password))) {
            res.json({
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user.id),
            });
        } else {
            res.status(401).json({
                message: "Invalid details"
            });
        }
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
   
}

    


module.exports = {registeringUser, loginUser}