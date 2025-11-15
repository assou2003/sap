const mongoose = require("mongoose")

/** Connexion Management */
mongoose.connect("mongodb://127.0.0.1:27017/SocialODB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("Connected to the server...."))
.catch(err => console.error("Connection error:", err));
/** User Schema */
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        require: true
    },
    lastName: {
        type: String,
        require: true
    },
    gender: {
        type: String,
        require: true
    },
    country: {
        type: String,
        require: true
    },
    pseudo: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true
    },
    password: {
        type: String,
        require: true
    },
    isOnline: {
        type: Boolean,
        require: false,
        default: false,
    },
    isValidated: {
        type: Boolean,
        require: true,
        default: false
    }
})

const User = mongoose.model("User", userSchema)

/** Post Schema */
const postSchema = new mongoose.Schema({
    content: {
        type: String,
        require: true
    },
    dateTime: {
        type: Date,
        require: true,
        default: Date.now
    },
    user: {
        type: mongoose.Types.ObjectId,
        ref: "User",
    }
})

const Post = mongoose.model("Post", postSchema)

/** Exports */
module.exports = {User, Post}