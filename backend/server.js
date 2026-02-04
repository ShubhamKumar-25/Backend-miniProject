
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
app.use(cors());
app.use(express.json());
const PORT = 5000;

// Now turns to connect MongoDB database(mongoose atlas) in our projects
mongoose.connect("mongodb+srv://<User_name type here>:<password type here>@cluster0.cbuavqm.mongodb.net/?appName=Cluster0")
    .then(() => console.log("Mongoose database is connected "))
    .catch((err) => console.log(`somethinh went wrong please cheack it${err}`));

// Now here we defined Schema
const studentSchema = new mongoose.Schema({
    name :{
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true,
        unique: true
    },
    city:{
        type: String,
        require: true
    },
    phone:{
        type: Number,
        require: true,
        unique: true
    }
}, { versionKey: false });
// Here i defined the models of mongoose database. 
const Students = mongoose.model("Students", studentSchema); 

// Now here i perform the all routes in this model
app.get('/students', async (req, res) => {
    try {
        const students = await Students.find();
        res.send(students);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
})


app.post("/students/add", async (req, res) => {
    try {
        const student = new Students(req.body);
        const savedStudent = await student.save();
        res.status(201).json(savedStudent);
    } catch (err) {
        if (err.code === 11000) {
            // Duplicate key error
            res.status(400).json({ error: "Duplicate value for phone or email" });
        } else {
            res.status(400).json({ error: err.message });
        }
    }
});



app.get('/', (req, res) => {
    res.send("Hello from backend side application")
})

app.get('/user/info', (req, res) => {
    const users = [
        {
            id: 1,
            name: "Rohan Gupta",
            city: "Bihar"
        },
        {
            id: 2,
            name: "Rahul Gupta",
            city: "Bihar"
        },
        {
            id: 3,
            name: "Rohit Gupta",
            city: "Bihar"
        },
        {
            id: 1,
            name: "Rohan Gupta",
            city: "Bihar"
        },
        {
            id: 4,
            name: "Sagar Gupta",
            city: "Bihar"
        }
    ]
    res.status(200).send(users);
})

app.listen(PORT, () => {
    console.log(`server is running on localhost:${PORT}`);
})