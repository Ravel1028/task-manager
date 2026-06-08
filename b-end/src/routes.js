const express =require("express")
const router = express.Router()
const { UserModel } = require("./model/user.model");
const { TaskModel } = require("./model/task.model");
const mongoose = require("mongoose")


router.route("/register")
.post(async(req,res)=>{
    try{
       
    if(!req.body){
            throw new Error("Enter Payload")
        }

     const {name,email,password} = req.body

     if(!name){
        throw new Error("Enter Name")
     }

     if(!email){
        throw new Error("Enter Email Address")
     }

     if(!password){
        throw new Error("Enter Password")
     }
       
    const existUser =await UserModel.findOne({ email })

      if(existUser){
        throw new Error("Account Already Exists")
      }

      const user = await UserModel.create({
        name,
        email,
        password
     })

     res.status(201).send({ message: "User Registered Successfully",token:user._id })

    }catch(error){
       res.status(400).send({error:error.message})
    }
})


//login user

router.route("/login")
.post(async(req,res)=>{
    try{

        const { email, password } = req.body

        if(!email){
            throw new Error("Enter Email Address")
        }

        if(!password){
            throw new Error("Enter Password")
        }

        const existUser = await UserModel.findOne({ email })

        if(!existUser){
            throw new Error("User Not Found")
        }

        if(existUser.password !== password){
            throw new Error("Enter Valid Password")
        }

        res.status(200).send({
            message: "User Logged In Successfully",
            token: existUser._id
        })

    } catch(error){
        res.status(400).send({ error: error.message })
    }
})


router.use((req,res,next)=>{
    try{
        const token = req.headers["user"];

        if (!token) {
            throw new Error("Login First");
        }

        if (!mongoose.Types.ObjectId.isValid(token)) {
            throw new Error("Enter Valid ID");
        }

        req.user = token;

        next(); // <-- REQUIRED

    }catch(error){
        res.status(400).json({ error: error.message });
    }
});



//profile
router.route("/profile")
 .get(async(req,res)=>{
    try{
         

      const user = await UserModel.findById(req.user).select("-password");

      return res.status(200).send(user);

    } catch(error){
        res.status(400).send({ error: error.message })
    }
 })
 
 router.route("/add-task")
 .post(async(req,res)=>{
    try{
        const { title, description ,category} = req.body;
        if(!title){
            throw new Error("Title is Required")
        }
        if(!description){
            throw new Error("Description is Required")
        }
        if(!category){
            throw new Error("Category is Required")
        }
       await TaskModel.create({ title, description, category, user: req.user });
        res.status(200).send({ message: "Task Added Successfully" });


    } catch(error){
        res.status(400).json({ error: error.message });
    }
 });

 router.route("/all-tasks")
.get(async (req, res) => {
    try {
        const tasks = await TaskModel.find({
            user: req.user
        });

        res.status(200).json(tasks);

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
})

 router.route("/task/:id")
.get(async (req, res) => {
  try {
    const task = await TaskModel.findById(req.params.id);

    if (!task) {
      throw new Error("Task Not Found");
    }

    res.status(200).json(task);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


router.route("/task/:id")
.put(async(req,res)=>{
     try {
        
       const id = req.params.id
       const { title, description ,category} = req.body;
        if(!title){
            throw new Error("Title is Required")
        }
        if(!description){
            throw new Error("Description is Required")
        }
        if(!category){
            throw new Error("Category is Required")
        }

        await TaskModel.findByIdAndUpdate(id,{
            title,
            description,
            category
        })

        return res.status(200).send({message: "Task Update"})

     } catch (error) {
        res.status(400).json({ error: error.message });
     }
})


 router.route("/task/:id")
.delete(async (req, res) => {
  try {
    const task = await TaskModel.findByIdAndDelete(req.params.id);

    if (!task) {
      throw new Error("Task Not Found");
    }

    res.status(200).json({message: "Task Deleted"});

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


module.exports =router