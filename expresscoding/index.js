const express=require("express");
const app=express();//by creating express object we can use all its functionalities
//express can create server through express request methods:get,post,put,delete,patch
//ll these methods have first parameter as route and second parameter as callback function which has  two objects request an dresponse
app.get("",(req,res)=>{
    res.send("welcome to page");
});
app.get("/home",(req,res)=>{
    res.send("welcome to homepage");
});
app.get("/contact",(req,res)=>{
    res.send("welcome to contactpage");
});
app.get("/aboutus",(req,res)=>{
    res.send("welcome to aboutuspage");
});
app.get("/services",(req,res)=>{
    res.send("welcome to servicespage");
});


// app.get("*",(req,res)=>{
//     res.send("404 page not found");
// })
app.get('/search', (req, res) => {
//   console.log(req.query);
//   res.send(`<h1>search result found</h1> ${req.query.name}
//     <a href='/aboutus'>Click here about page</a>,
//     <a href='/contact'>Click here about page</a>,
//     <a href='/home'>Click here about page</a>,
//     <a href='/services'>Click here about page</a>
//     `);
const data=req.query.name;
if(!data){
    res.send("search without result");
}
else{
    res.send("my name is "+req.query.name);
}

});
app.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});



//html,css,js,typescript,next.js,react,tailwind css,
//



//get data transmission ke liye url use krta h,post --request headers

//js mai html as string parse hoti h
//js string types:single quote double quote,backticks(template string)
//read status codes 100-500 ------exam
//npm init
//npm i express



