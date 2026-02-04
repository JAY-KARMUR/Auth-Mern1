const User = require('../models/user')
const  {hashPassword, comparePassword} = require ('../helpers/auth')
const jwt = require('jsonwebtoken');

const test = (req, res) => {
    res.json('test is working')
}

//Register Endpoint
const registerUser = async(req, res) => {
    try {
        const {name,email,password} = req.body; 
        //Check if name was present
        if(!name){
            return res.json({
                    error : 'Name is require'
                })
        };
        //Check if password is good
        if(!password || password.length < 6){
            return res.json({
                error : 'Password is Required or password must me contain at list 6 character'
            })
        };
        //Check for mail
        const exist = await User.findOne({email});
        if(exist){
            return res.json({
                error : 'Email is already taken'
            })
        }

        const hashedPassword = await hashPassword(password)

        //Create a new user
        const user = await User.create({name, email, password : hashedPassword,});
        return res.json(user);

        
    } catch (error) {
        console.log(error);
        
    }

}

//Login Endpoint
const loginUser = async(req, res) => {
    try {
        const {email, password} = req.body;

        //Check if user found
        const user = await User.findOne({email});
        if(!user){
            return res.json({
                error: 'No user found. Register first'
            })
        }

        //Check if password is correct or not
        const match = await comparePassword(password, user.password)
        if (match) {
            // Send as an object so React can read it easily
            //return res.json({ message: 'Login successful' });
            jwt.sign({email:user.email, id:user._id, name:user.name},process.env.JWT_SECRET,{},(err,token) => {
                if(err)throw err;
                res.cookie('token', token).json(user)
            })
        } else {
            // Explicitly return an error object so toast.error triggers
            return res.json({ error: 'Password does not match' });
        }
    } catch (error) {
        console.log(error)
        return res.status(500).json({ error: 'Internal server error' });
    }
}


//getproflie Endpoint
const getProfile = (req, res) => {
    const {token} = req.cookies
    if(token){
    jwt.verify(token, process.env.JWT_SECRET, {}, (err, user) => {
        if(err) throw err;
        res.json(user)
    })
    }else{
        res.json(null)
    }

}

module.exports = {test, registerUser, loginUser, getProfile}