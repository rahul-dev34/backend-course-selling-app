const bcrypt = require('bcrypt')
const express = require('express')
const router = express.Router()
const User =require('../models/user')
const SECRET_KEY = 'rahulteesmaarburnwal'
const jwt =require('jsonwebtoken')
const {z}=require('zod')

const userValidation=z.object({
    name:z.string().min(3),
    email:z.string().email(),
    password:z.string().min(6)
})

const loginValidation =z.object({
    email:z.string().email(),
    password:z.string().min(6)
})

router.post('/signup',async(req,res)=>{
    const parshed = await userValidation.parse(req.body)
    const {name , email , password} = parshed
    const hashedPassword = await bcrypt.hash(password,10)
    const user = await User.create({
        name ,
        email ,
        password:hashedPassword
    })
    const token =jwt.sign({id:user._id},SECRET_KEY)
    res.status(201).json({
        token:token
    })
})

router.post('/login',async(req,res)=>{
    const parsed =await loginValidation.parse(req.body);
    const {email,password}=parsed
    const user = await User.findOne({email})
    if(!user){
        return res.status(404).send('User nhi mila')
    }
    const isMatch = await bcrypt.compare(password,user.password)
    if(!isMatch){
        return res.status(401).send('password galat h')
    }
    const token = jwt.sign({id:user._id},SECRET_KEY)
    res.json({
        token:token
    })
})



module.exports =router





