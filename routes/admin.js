const express = require ('express')
const router =express.Router()
const bcrypt = require('bcrypt')
const jwt =require('jsonwebtoken')
const Admin = require('../models/user')
const SECRET_KEY ='rahulthedon'
const{z}=require('zod')

const adminValidation =z.object({
    name:z.string().min(4),
    email:z.string().email(),
    password:z.string().min(6)
})

const loginValidation =z.object({
    email:z.string().email(),
    password:z.string().min(6)
})

router.post('/signup',async(req,res)=>{
    const parsed = await adminValidation.parse(req.body)
    const {name ,email,password}=parsed;
    const hashedPassword = await bcrypt.hash(password,10)
    const admin = await Admin.create({
        name,
        email,
        password:hashedPassword
    })
    const token =jwt.sign({id:admin._id},SECRET_KEY)
    res.status(201).json({
        token:token
    })
})

router.post('/login',async(req,res)=>{
    const parsed = await loginValidation.parse(req.body)
    const {email,password}=parsed
    const admin = await Admin.findOne({email})
    if(!user){
        return res.status(404).send('Admin nhi mila')
    }
    const isMatch= await bcrypt.compare(password,user.password)
    if(!isMatch){
        return res.status(401).send('password galat h')
    }
    const token = jwt.sign({id:admin._id},SECRET_KEY)
    res.json({
        token :token
    })
})

module.exports =router