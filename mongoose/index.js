//mongoose lode from library
const mongoose = require('mongoose')
//let's connect the mongoDB
mongoose.connect("mongodb://localhost:27017/testdb")

.then(async() => {
    const Person=mongoose.model("Person",{name:String,age:Number,dept:String,city:String},"Person");
    await Person.create({name:"Madhu",age:20,dept:"MECH",city:"covai"});
    await Person.create({name:"Pravee",age:23,dept:"AIDS",city:"Erode"});
    await Person.create({name:"vijay",age:45,dept:"IT",city:"Chennai"});
    await Person.create({name:"Ajith",age:50,dept:"EEE",city:"Madhurai"});

    console.log("Two Person inserted");
//Read
    const allpepole= await Person.find();
    console.log("All Pepole",allpepole);
//Update
  await Person.updateOne({name:"Pravee"}, {age: 30});    
    console.log("updated")
//Delete
     await Person.deleteOne({name:"Madhu"});
     console.log("deleted")


    await mongoose.disconnect();

})
.catch(err => console.error(err));