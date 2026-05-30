const express = require('express')
const app =express()
const mongoose =require('mongoose')
const cors = require('cors')

app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://127.0.0.1:27017/course-selling")
.then(() => console.log("MongoDB connected ✅"))
  .catch((err) => console.log(err))
   

  const userRouter = require('./routes/user')
  const adminRouter = require('./routes/admin')
  const courseRouter = require('./routes/course')

  app.use('/user',userRouter)
  app.use('/admin',adminRouter)
  app.use('/course',courseRouter)

  app.use((err,req,res,next)=>{
    console.log(err.message)
    res.status(500).json({
      message:err.message
    })
  })

  app.listen(3000,()=>{
    console.log('server chal rha h')
  })