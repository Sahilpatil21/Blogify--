const Comment = require('../models/comment');
const Blog = require('../models/Blog');

exports.addComment = async (req, res) => {
   try {
        const { blogId, content } = req.body;

        const comment = await Comment.create({
            content,
            blog: blogId,
            user: req.user.id
        });

        await Blog.findByIdAndUpdate(blogId, {
            $push: { comments: comment._id }
        });

        res.redirect(`/blogs/${blogId}`);
    } catch (err) {
        console.error(err);
        res.status(500).send('Failed to add comment');
    }
};
