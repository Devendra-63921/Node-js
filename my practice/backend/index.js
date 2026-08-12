import express from "express";
import cors from "cors";

const app=express();

app.use(cors());
app.use(express.json());

let users=[
    {name:"Golu", bio:"I am special"},
    {name:"Rahul", bio:"I am student"},
    {name:"Pranjal", bio:"I am a boy"}
];


let skills=[
    {name:"Javascript"},
    {name:"c++"},
    {name:"java"},
    {name:"Node.js"},
];


let projects=[
    {name:"Portfolio Website", description:"My personal portfolio"},
    {name:"Todo App", description:"A simple todo applicatoin"},
    {name:"Weather App", description:"It analysis the application"}
];

app.get("/users",(req,res)=>{
    res.status(200).json(users)
});


app.get("/skills",(req,res)=>{
    res.status(200).json(skills)
});



app.get("/projects",(req,res)=>{
    res.status(200).json(projects)
});


app.listen(3000,()=>{
    console.log("server is running at port 3000");
});