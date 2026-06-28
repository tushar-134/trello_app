const express = require("express");
const app = express();


// sername/password ||  USERS TABLE 
const users = [{
    id:1,
    username:"harikart",//uniqueness constraint
    password:"1212121"
},{
    id:2,
    username:"raman",
    password:"1121213"
}];

//organization || ORGANIZATION TABLE
const organization = [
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
const boards = [{
     id:1, 
     titles :"100xschool website fortend",
     organizationId:1
}];

//issues || ISSUES TABLES
const issues = [{
    id:1, 
    title:"Add dark mode",
    boardId:1
},{
    id:2,
    title:"Allow admin to create more coursess",
    boardId:1
}];

app.listen(3000);