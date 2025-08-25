const mongoose = require('mongoose');

let postSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true

    },
    message: {
        type: String,
        required: true

    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

let newPost = mongoose.model('newPost', postSchema);

module.exports = newPost;