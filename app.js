if(process.env.NODE_ENV !="production"){
require('dotenv').config();
}
// console.log(process.env.SECRET);


const express = require("express");// require express 
const app = express(); // app variable where we can require express
const mongoose = require("mongoose");// mongoose shell
const path = require("path"); // path for public/views
const methodOverride = require("method-override");// for method Override
const ejsMate=require("ejs-mate");// for ejs file
const ExpressError=require("./utils/ExpressError.js");
const session=require("express-session");
const MongoStore = require('connect-mongo');
const flash=require("connect-flash");
const passport = require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js");

const listingRouter=require("./routes/listing.js");
const reviewsRouter=require("./routes/review.js");
const userRouter=require("./routes/user.js");


// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const dbUrl=process.env.ATLASDB_URL;


main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(dbUrl);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));
app.use(express.json());


const store=MongoStore.create({
  mongoUrl:dbUrl,
  crypto:{
    secret:process.env.SECRET,
  },
  touchAfter:24*3600,  // update after 24 hour in second(24*3600);
});

store.on("error",()=>{
  console.log("Error in mongo session store",err);
});

const sessionOptions={
  store,
  secret:process.env.SECRET,
  resave:false,
  saveUninitialized:true,
  cookie:{
    expires: Date.now() +7*24*60*60*1000,
    maxAge:7*24*60*60*1000,
    httpOnly:true,
  },
};




app.use(session(sessionOptions));
app.use(flash()); // before listing use

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
  res.locals.success=req.flash("success");
  res.locals.error=req.flash("error");
  res.locals.currUser=req.user;
  next();
});

// app.get("/demouser",async(req,res)=>{
//   let fakeUser=new User({
//     email:"student@gmail.com",
//     username:"delta-student",
//   });
//   let registeredUser=await User.register(fakeUser,"helloword");
//   res.send(registeredUser);
// });


app.use("/listings",listingRouter);// means anywhere at  server i found /listings there use listings
// const listings=require("./routes/listing.js"); which exports by route/listing.js
app.use("/listings/:id/reviews",reviewsRouter);
app.use("/",userRouter);

app.use((err, req, res, next) => {
  let { statusCode = 500,message="something went wrong"} = err;
  res.status(statusCode).render("error.ejs",{message});
  // res.status(statusCode).send(message);
  // res.send("Page not found");
});


app.listen(8080, () => {
  console.log("✅ Server is listening on http://localhost:8080");
});



















































// //Error Handle Middlewere
// app.use((err,req,res,next)=>{
//  let {statusCode,message}=err;
//  res.status(statusCode).send(message);
// });

// app.get("/testListing", async (req, res) => {
//   let sampleListing = new Listing({
//     title: "My New Villa",
//     description: "By the beach",
//     price: 1200,
//     location: "Calangute, Goa",
//     country: "India",
//   });

//   await sampleListing.save();
//   console.log("sample was saved");
//   res.send("successful testing");
// });

// app.get("/testListing", async (req, res) => {
//   let sampleListing = new Listing({
//     title: "My New Villa",
//     description: "By the beach",
//     price: 1200,
//     location: "Calangute, Goa",
//     country: "India",
//   });

//   await sampleListing.save();
//   console.log("sample was saved");
//   res.send("successful testing");
// });

// const express=require("express");
// const app=express();
// const mongoose=require("mongoose");
// const Listing = require("./models/listing");
// const path=require("path");
// const methodOverride=require("method-override");
// const ejsMate=require("ejs-mate");

// const  MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";

// main().then(()=>{
//     console.log("connected to DB");
// }).catch(err=>{
//     console.log(err);
// });

// async function main(){
//     await mongoose.connect(MONGO_URL);
// };

// app.get("/",(req,res)=>{
//     res.redirect("/listings");
// })

// app.set("view engine","ejs");
// app.set("views",path.join(__dirname,"views"));
// app.use(express.urlencoded({ extended: true }));
// app.use(methodOverride("_method"));
// app.engine("ejs",ejsMate);
// app.use(express.static(path.join(__dirname,"/public")));  

// //find route
// app.get("/listings",async(req,res)=>{
//     const allListing=await Listing.find({});
//     // res.render("/listings/index.ejs",{allListing});// error 
//     res.render("listings/index.ejs", { allListing });// correct
// });

// // new Route
// app.get("/listings/new",(req,res)=>{
//     res.render("listings/new.ejs");
// });

// //show Route
// app.get("/listings/:id",async(req,res)=>{
//     let {id}=req.params;
//     const listing=await Listing.findById(id);
//     res.render("listings/show.ejs",{listing});
// });

// //create Route
// app.post("/listings",async(req,res)=>{
//     const newListing=new Listing(req.body.listing);
//     await newListing.save();
//     res.redirect("/listings");
// });

// //Edit Route
// app.get("/listings/:id/edit",async(req,res)=>{
//     let {id}=req.params;
//  const listing=await Listing.findById(id);
//      res.render("listings/edit.ejs",{listing});
// });

// //update Route

// app.put("/listings/:id",async(req,res)=>{
//      let {id}=req.params;
//    await Listing.findByIdAndUpdate(id,{...req.body.listing});
//    res.redirect("/listings");
// });

// // DELETE ROUTE
// app.delete("/listings/:id",async(req,res)=>{
//     let {id}=req.params;
//     await Listing.findByIdAndDelete(id);
//     res.redirect("/listings");
// });

// // app.get("/testListing",async(req,res)=>{
// //     let samplelisteing=new Listing({
// //         title:"My new villa",
// //         description:"By the beach",
// //         price:1200,
// //         location:"Calangute,goa",
// //         country:"india",
// //     });

// //     await samplelisteing.save();
// //     console.log("save database");
// //     res.send("succesfully!!");
// // });

// app.listen(8080,()=>{
//     console.log("server is listening to port 8080");
// });