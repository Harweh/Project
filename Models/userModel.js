const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
    name: {
        type: String, 
        require:[ true, "Please enter youur name"],
    },

    email: {
        type: String, 
        require: [true, "please enter your email"],
        unique:true
    },

    password: {
        type: String, 
        require: [true, "Please enter your password"],
    },
}, {
    timestamp: true,
});

module.exports = mongoose.model('User', UserSchema)