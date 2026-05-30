const express =require('express')
const router =express.Router()
const Course =require('../models/course')
const adminMiddleware =require('../middleware/adminMiddleware')
const userMiddleware =require('../middleware/userMiddleware')


router.post('/course',adminMiddleware,async(req,res)=>{
    const {title,price,description}=req.body;

    const course =await Course.create({
        title,
        price,
        description
    })
    res.status(201).json({
        course:course
    })
})

router.get('/course',userMiddleware,async(req,res)=>{
    const course = await Course.find()
    res.json({
        course:course
    })
})

router.put('/course/:id',adminMiddleware,async(req,res)=>{
    const id =req.params.id;
    const updatedCourse = await Course.findByIdAndUpdate(id,req.body,
        {new:true}
    )
    res.json({
        updatedCourse:updatedCourse
    })
})

module.exports =router