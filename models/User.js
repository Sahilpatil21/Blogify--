const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    pass: {
        type: String,
        required: true
    },
    ProfilePic: {
        type: String,
        default: ''
    },
    Public_id: {
        type: String,
        default: ''
    },
    Bio: {
        type: String,
        default: ''
    },
    blogs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Blog'
    }],
    comments: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Comment'
    }],
}, {
    timestamps: true  // This will automatically add createdAt and updatedAt fields
});

const User = mongoose.model('User', UserSchema);
module.exports = User;