const express=require("express");
const app=express();
const port=8080;

const path=require("path");


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));


app.listen(port,()=>{
    console.log("server is working");
})

app.get("/",(req,res)=>{
    res.send("server");
});


app.get("/form",(req,res)=>{
    res.render("home.ejs");
})

app.post("/form",(req,res)=>{
    let{name,focus}=req.body;
    console.log(req.body);
    res.render("post.ejs",{name,focus});
})