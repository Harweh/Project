const jwt = require("jsonwebtoken")

// protected middleware
const authMiddleware = async (req, res, next) => {
    // let token;

    // if (
    // req.headers.authorization &&
    // req.headers.authorization.startsWith("Bearer")
    
    // ) {
    //     const token = req.headers.authorization.split(" ")[1]

    //     try {
    //         const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //         //get user from token, excluding password
    //         req.user = decoded.id
    //         next()
    //     } 
    //     catch (error) {
    //         res.status(401).json({
    //             message: "Not authorized, token failed"
    //             });
    //     }
    // }

    // if(!token){
    //     res.status(401).json({
    //         sucess: false,
    //         message:  "Not authorized, no token"
    //     })
    // }

    const token = req.headers['authorization'].split(' ')[1]

    if(!token) {
        return res.status(401).json({
            success: false,
            message: 'No token, authorization denied'
        })
    }

    try {
        const decoded = jwt.verify(token, "mynewsecret", )
        req.user = decoded
        next()
    }
    catch (error) {
        
    }res.status(401).json({
        success:false,
        message:err.message
    })
}


module.exports = authMiddleware