const express = require('express');
const { isAuthenticated } = require('../controllers/AuthController');
const { createBlog, getNewBlog,ViewBlogs,getBlogBYID,BlogDetails,getEditeBlog, updateBlog,deleteBlog} = require('../controllers/NewBlog');
const multer = require('multer');
const path = require('path');

// Initialize multer with the same configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public/uploads/');
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'image-' + uniqueSuffix + path.extname(file.originalname).toLowerCase());
    }
});

const fileFilter = (req, file, cb) => {
    const filetypes = /jpe?g|png|gif/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    
    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb(new Error('Only images are allowed'));
    }
};

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: fileFilter
});

const BlogRoutes = express.Router();

BlogRoutes.get('/blogs/new', isAuthenticated, getNewBlog);
BlogRoutes.post('/blogs/new', isAuthenticated, upload.array('images', 5), createBlog);
BlogRoutes.get('/blogs',isAuthenticated,ViewBlogs);
BlogRoutes.get('/blogdetails/:id',isAuthenticated,getBlogBYID);
BlogRoutes.get('/blogs/:id',isAuthenticated,BlogDetails);
BlogRoutes.get('/blogs/edit/:id',isAuthenticated,getEditeBlog)
BlogRoutes.put('/blogs/edit/:id', isAuthenticated, upload.array('image',5), updateBlog);
BlogRoutes.delete('/blogs/delete/:id',isAuthenticated,deleteBlog)
BlogRoutes.get('/blogs/delete/:id',isAuthenticated,deleteBlog)
module.exports = BlogRoutes;