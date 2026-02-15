
const express=require("express");
const app=express();
const err=require("./middleware/errorhandler");

app.get("/",(req,res)=>{
    res.send("welcome to home page");
});

app.use((req,res,next)=>{
    const error=new Error("something went wrong");
    error.statusCode=404;
    error.status="fail";
    next(error);

});
app.use(err);

app.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});
