const mongoose= require('mongoose');
mongoose.connect("mongodb://localhost:27017/student")
.then(async() =>{
    const student=mongoose.model("student",{name:String,age:Number,city:String});
    await student.create({name:"Monoj",age:22,city:"coimbatore"});
    await student.create({name:"Ragul",age:25,city:"chennai"});
    await student.create({name:"Priya",age:19,city:"coimbatore"});
    await student.create({name:"Karthik",age:28,city:"bangalore"});
    await student.create({name:"Divya",age:21,city:"coimbatore"});
    await student.create({name:"Sneha",age:18,city:"chennai"}); 
    console.log("six students inserted")

    const allPepole= await student.find();
    console.log("all pepole",allPepole);

   const fromcovai =await student.find({city:"coimbatore"});
   console.log("finded",fromcovai)

   const greater21= await student.find({age:{$gt:21}});
   console.log("finded",greater21)

   
       await student.updateOne({name:"Karthik"},{$set:{city:"hyderabad"}});
       console.log("updated karthik")
       await student.updateOne({name:"Divya"},{$set:{age:23}});
       console.log("divya updated")
       const lessthan= await student.find({age:{$lt:20}});
       console.log("lessthan",lessthan)

       console.log(student);

       await mongoose.disconnect();
})
.catch(err => {
    console.error("Connection error", err);
});






  