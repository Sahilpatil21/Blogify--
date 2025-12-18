const express = require('express');
const bcryptjs = require('bcryptjs');
const User = require('../models/User');
// const passport=require('passport');
const JWT=require('jsonwebtoken');
// const cookies=require('cookie-parser');
const Blog = require('../models/Blog');
const Comment = require('../models/comment');

const getLoggedin = (req, res) => {
    res.render('Login');
};

const isAuthenticated = (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.redirect('/Login');
  }

  try {
    const decoded = JWT.verify(token, 'anykey');
    req.user = decoded; // ✅ SINGLE SOURCE OF TRUTH
    next();
  } catch (err) {
    console.error('JWT ERROR:', err);
    return res.redirect('/Login');
  }
};
const LoginSuccess = async (req, res) => {
    try {
        const { email, pass } = req.body;
        const UserFound = await User.findOne({ email });
        
        if (!UserFound) {
            return res.status(400).send('Invalid email or password');
        }

        const isMatch = await bcryptjs.compare(pass, UserFound.pass);
        if (!isMatch) {
            return res.status(400).send('Invalid email or password');
        }

        const Token = JWT.sign(
            {
                id: UserFound._id,
                email: UserFound.email,
                name: UserFound.name,
            },
            'anykey',
            { expiresIn: '3d' }
        );

        res.cookie('token', Token, {
            maxAge: 3 * 24 * 60 * 60 * 1000, // 3 days in milliseconds
            httpOnly: true,
            secure: false,
            sameSite: 'lax' 
        });

        // Redirect to dashboard after successful login
        return res.redirect('/UserDashBoard');
    } catch (error) {
        console.error('Login Error:', error);
        return res.status(500).send('Error during login');
    }
};

const Register = (req, res) => {
    res.render('register');
};

const RegisterSuccess = async (req, res) => {
    const { name, email, pass } = req.body;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).send('User already exists with this email');
        }
        const HashPass = await bcryptjs.hash(pass, 10);
        await User.create({
            name,
            email,
            pass: HashPass,
        });
        res.redirect('/Login');
    } catch (error) {
        console.error('Registration Error:', error);
        res.status(500).send(`Error: ${error.message}`);
    }
};
const getDashBoard = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.redirect('/Login');
    }

    const userId = req.user.id; // ✅ DEFINED FIRST

    const userData = await User.findById(userId)
      .select('name email createdAt');

    if (!userData) {
      return res.redirect('/Login');
    }

    const blogs = await Blog.find({ author: userId })
      .sort({ createdAt: -1 })
      .limit(4);

    const blogsCount = await Blog.countDocuments({ author: userId });
    const commentsCount = await Comment.countDocuments({ user: userId });

    const joinDate = userData.createdAt
      ? new Date(userData.createdAt).toDateString()
      : 'Recently';

    res.render('UserDashBoard', {
      user: {
        _id: userData._id,
        name: userData.name,
        email: userData.email,
        joinDate
      },
      stats: {
        blogs: blogsCount,
        comments: commentsCount
      },
      blogs
    });

  } catch (error) {
    console.error('Dashboard Error:', error);
    res.status(500).send('Error loading dashboard');
  }
};
const getLoggedOut = (req, res) => {
    try {
        // Clear the token cookie
        res.clearCookie('token', {
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    });
        
        // Redirect to login page
        res.redirect('/Login');
    } catch (error) {
        console.error('Logout Error:', error);
        res.status(500).send('Error during logout');
    }
};
module.exports = {
    getLoggedin,
    isAuthenticated,
    LoginSuccess,
    Register,
    RegisterSuccess,
    getDashBoard,
    getLoggedOut
};