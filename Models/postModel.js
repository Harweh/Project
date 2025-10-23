const {default: mongoose} = require(mongoose); 
const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    title: {type: String, require: true},

    content: {type: String, require: true},

    author: {type: String, default: "Anonymous"},

    createdAt: {type: Date, default: Date.now},

});

module.exports = mongoose.model("post", postSchema)