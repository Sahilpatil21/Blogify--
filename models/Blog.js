const mongoose = require('mongoose');
const BlogSchema = new mongoose.Schema({
    title: String,
    content: String,
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    image: [{
        url: String,
        public_id: String
    }],
    comments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment'
}]
}, { 
    timestamps: true,
    strictPopulate: false  // Only use this if you can't fix the population paths
});

const Blog = mongoose.model('Blog', BlogSchema);
module.exports = Blog;