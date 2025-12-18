const Blog = require("../models/Blog");
const User = require("../models/User");

const getNewBlog=(req,res)=>{
    res.render('NewBlog')
}
const createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;

    const images = [];
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        images.push({
          url: `/uploads/${file.filename}`,
          public_id: file.filename
        });
      });
    }

    const newBlog = new Blog({
      title,          // ✅ lowercase
      content,        // ✅ lowercase
      author: req.user.id,
      image: images
    });

    await newBlog.save();
    res.redirect('/UserDashBoard');

  } catch (error) {
    console.error('Error creating blog:', error);
    res.status(500).send('Error creating blog');
  }
};

// In controllers/NewBlog.js
// In controllers/NewBlog.js
const ViewBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({})
            .populate('author', 'name email')  // Populate author with name and email
            .populate('comments');  // Populate comments if needed
            
        // Debug log
        console.log('Fetched blogs:', JSON.stringify(blogs, null, 2));
        
        res.render('blog', {
            title: 'Blogs',
            blogs,
            User: req.user
        });
    } catch (error) {
        console.error('Error fetching blogs:', error);
        res.status(500).send('Error loading blogs: ' + error.message);
    }
}
const getBlogBYID = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id)
  .populate('author', 'name email')
  .populate({
    path: 'comments',
    populate: { path: 'user', select: 'name' }
  });
        if (!blog) {
            return res.status(404).send('Blog not found');
        }
        res.render('blogdetails', {
  blog,
  user: req.user
});

    } catch (error) {
        console.error('Error fetching blog details:', error);
        res.status(500).send('Error loading blog. Please try again later.');
    }
};
const BlogDetails = async (req, res) => {
    try {
    const blog = await Blog.findById(req.params.id)
    .populate('author', 'name')
    .populate({
        path: 'comments',
        populate: {
            path: 'user',
            select: 'name'
        }
    });

    res.render('blogDetails', {
      blog,
      user: req.user|| null,
    });
  } catch (error) {
    console.error('Error fetching blog details:', error);
    res.status(500).send('Error loading blog');
  }
};

const getEditeBlog=async(req,res)=>{
    const blog=await Blog.findById(req.params.id)
    if(!blog){
        return res.status(404).send('Blog not found')
    }
    res.render('editBlog',{blog,user:req.user})
}

const updateBlog = async (req, res) => {
  try {
    const { title, content } = req.body;

    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).send('Blog not found');

    // owner check
    if (String(blog.author) !== String(req.user.id)) {
      return res.status(403).send('Unauthorized');
    }

    blog.title = title;
    blog.content = content;

    if (req.files && req.files.length > 0) {
      const fs = require('fs');
      const path = require('path');

      // delete old images
      blog.image.forEach(img => {
        const oldPath = path.join(__dirname, '..', 'public', img.url);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      });

      blog.image = req.files.map(file => ({
        url: `/uploads/${file.filename}`,
        public_id: file.filename
      }));
    }

    await blog.save();
    res.redirect(`/blogs/${blog._id}`);

  } catch (error) {
    console.error('Error updating blog:', error);
    res.status(500).send('Error updating blog');
  }
};


const cloudinary = require('../config/cloudinary');

const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).send('Blog not found');

    if (String(blog.author) !== String(req.user.id)) {
      return res.status(403).send('Unauthorized');
    }

    const fs = require('fs');
    const path = require('path');

    // delete images from disk
    blog.image.forEach(img => {
      const imgPath = path.join(__dirname, '..', 'public', img.url);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    });

    await Blog.findByIdAndDelete(blog._id);
    res.redirect('/UserDashBoard');

  } catch (error) {
    console.error('Error deleting blog:', error);
    res.status(500).send('Error deleting blog');
  }
};




module.exports={
    getNewBlog,
    createBlog,
    ViewBlogs,
    getBlogBYID,
    BlogDetails,
    getEditeBlog,
    updateBlog,
    deleteBlog
}