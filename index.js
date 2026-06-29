const express = require("express");
const jwt = require("jsonwebtoken");
const { authmiddleware } = require("./middleware");
const app = express();
app.use(express.json());

let USERS_ID = 1;
let ORGANIZATIONS_ID = 1;
let BOARDS_ID = 1;
let ISSUES_ID = 1;

// sername/password ||  USERS TABLE 
const USERS = [];

//organization || ORGANIZATION TABLE
const ORGANIZATION = [
    {   
        id : 1,
        title : "100xdevs", 
        description : "Learning coding platform",
        admin : 1,
        members : [2]
    },
    {
        id : 2,
        title : "raman org",
        description : "Experimenting",
        admin : 1,
        members : []
    }
];

//boards || BOARDS TABLES 
const BOARDS = [{
     id:1, 
     titles :"100xschool website fortend",
     organizationId:1
}];

//issues || ISSUES TABLES
const ISSUES = [{
    id:1, 
    title:"Add dark mode",
    boardId:1,
    status:"In_progress" // next_up | "in_progress" || "done" || archieved  
},{
    id:2,
    title:"Allow admin to create more coursess",
    boardId:1,
    status:"Done"
}];
//relationships in Dbs - one to many , many to many ,

//CREATE ROUTES 
app.post("/signup", (req,res)=>{
   const username = req.body.username;
   const password = req.body.password;
    
   const userExist = USERS.find(u => u.username == username);
   if(userExist){
       res.status(411).json({
          message:"user with this username already exists"
       })
       return;
   }

   USERS.push({
    username,
    password,
    id:USERS_ID++
   })

   res.json({
      message : "You have signed up succesfully" 
   })
})

app.post("/signin" ,(req, res)=>{
    const username = req.body.username;
    const password = req.body.password;

    const userExist = USERS.find(u => u.username === username && u.password === password);
    if(!userExist){
        res.status(403).json({
            message:"Incorrect Credentials"
        })
        return;
    }
    
    const token = jwt.sign({
        userId : userExist.id
    },"aftdfsklfjlasdfkldsajfklasdj");

    res.json({
        token
    })
})

//AUTHECTICATION ROUTE 
app.post("/organization", authmiddleware ,(req, res)=>{
    // eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTc4MjY3Njc0OH0.CNdqTMnooWwHk9s4ZsL80o9mbjn_bMP6xj50HIWeWpQ
    const user = req.userId;

    ORGANIZATION.push({
        id:ORGANIZATIONS_ID++,
        title:req.body.title,
        description : req.body.description, 
        admin: userId, 
        members: []
    })
    res.json({
        message:"Org created", 
        id:ORGANIZATIONS_ID-1 
    })
})

app.post("/add-member-to-organization",authmiddleware, (req,res)=>{
    const userId  = req.userId;
    const organizationId = req.body.organizationId;
    const memberUserUsername = req.body.organizationId;
    
    const organization = ORGANIZATION.find(org => org.id === organizationId);

    if(!organization || organization.admin !== userId){
        res.status(411).json({
            message: "Either this org doesnot exist or you are not an admin of this org",
        })
        return;
    }

    const memberUser = USERS.find(u => u.username === memberUserUsername);
    
    if(!memberUser){
        res.status(411).json({
            message:"No user with this username exists in our db"
        })
        return
    }

    organization.members.push(memberUser.id);

    res.json({
        message: "New member added"
    })
})

app.post("/board", (req, res)=>{

})

app.post("/issue" , (req, res)=>{

})


//READ
//organization 
app.get("/organization" , authmiddleware, (req,res)=>{
    const userId = req.userId;
    const organizationId = req.query.organizationId;

    const organization = ORGANIZATION.find(org => org.id === organizationId);

    if(!organization || organization.admin !== userId){
        res.status(411).json({
            message:"Either this org doesnot exist as you"
        })
        return;
    }
    res.json({
        organization:{
            ...organization, 
            members: organization.members.map(memberId=>{
                const user = USERS.find(user => user.id === memberId);
                return{
                    id:user.id,
                    username: user.username
                }
            })
        }
    })
})


/// /board?organizationId=1;
app.get("/board", (req, res)=>{

})

app.get("/issue", (req, res)=>{

})

app.get("/member", (req, res)=>{

})

//update 
app.put("/issues", (req,res)=>{

})

//DELETE
app.delete("/members", authmiddleware, (req, res)=>{
   const userId  = req.userId;
    const organizationId = req.body.organizationId;
    const memberUserUsername = req.body.organizationId;
    
    const organization = ORGANIZATION.find(org => org.id === organizationId);

    if(!organization || organization.admin !== userId){
        res.status(411).json({
            message: "Either this org doesnot exist or you are not an admin of this org",
        })
        return;
    }

    const memberUser = USERS.find(u => u.username === memberUserUsername);
    
    if(!memberUser){
        res.status(411).json({
            message:"No user with this username exists in our db"
        })
        return
    }

    organization.member = organization.members.filter(user => user.id !== memberUser.id);

    res.json({
        message: "New member delete"
    })
})

app.listen(5000);