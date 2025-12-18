require('dotenv').config();
// const passport=require('passport')
const express = require('express');
const app = express();
const mongoose=require('mongoose');
const path=require('path');
const cookieParser = require('cookie-parser');
app.use(cookieParser());
const User = require('./models/User');
const bscryptjs=require('bcryptjs');
const UserRoutes = require('./routes/authRoutes');
const BlogRoutes = require('./routes/NewBlog');
const commentRoutes = require('./routes/commentRoutes');
const methodOverride = require('method-override');
// const passportConfig = require('./config/passport');
// const flash = require('connect-flash');
// app.use(flash());
// app.use((req, res, next) => {
//     res.locals.success = req.flash('success');
//     res.locals.error = req.flash('error');
//     next();
// });
const port = process.env.PORT || 3000;
mongoose.connect(process.env.Url).then(()=>{console.log('connected to database')}).catch(()=>{console.log('err occured')});
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'))
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));

// Handle favicon.ico request
app.get('/favicon.ico', (req, res) => res.status(204).end());
app.use((req, res, next) => {
  res.locals.User = req.user || null;
  next();
});
app.use('/',UserRoutes);
app.use('/',BlogRoutes);
app.use('/comments', require('./routes/commentRoutes'));
app.use('/', commentRoutes);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});