const express=require("express");
const path=require("path");

const app=express();
const publicpath=path.join(__dirname,'/public');
// console.log(publicpath);
app.use(express.static(publicpath));//middleware function
app.get("",(req,res)=>{
    res.sendFile(`${publicpath}/index.html`);});
app.get("/about",(req,res)=>{
    res.sendFile(`${publicpath}/about.html`);});
app.get("/contact",(req,res)=>{
    res.sendFile(`${publicpath}/contact.html`);});
app.get("/profile",(req,res)=>{
    res.sendFile(`${publicpath}/profile.html`);});
app.get("/home",(req,res)=>{
    res.sendFile(`${publicpath}/home.html`);});

app.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});


//flowdiagram level0.level1.level2
//prd//figma se




// const express=require("express");
// const path=require("path");
// const app=express();
// const publicpath=path.join(__dirname,'/publicfolder');
// console.log(publicpath);
//app.use(express.static(publicpath));//middleware function
//app.listen(8000, () => {
//console.log("Server running on http://localhost:8000");});








// const express = require("express");
// const app = express();


// app.post("/hello", (req, res) => {

//   console.log("POST request received!");

//   res.send("Hello! POST route is working.");
// });


// app.listen(8000, () => {
//   console.log("Server running on http://localhost:8000");
// });









// const express = require("express");
// const app = express();

// app.post("/hello", (req, res) => {
//   res.send("POST route is working!");
// });

// app.listen(8000, () => {
//   console.log("Server running on http://localhost:8000");
// });

