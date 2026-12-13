const express = require("express");
const server = express();
const port = 2000;

server.use(express.json())

const Ardayda =[
    {id:1, age:33, name:"cabdiqai", phone:6104457},
    {id:2, age:22, name:"hooyo rooda", phone:6262515},
    {id:3, age:11,name:"cali", phone:4417597}
]

server.get("/", (req,res)=>{
    res.send("hello every body")
})
server.get("/Ardayda", (req,res)=>{
    res.send(Ardayda)
})
server.post("/Ardayda", (req,res)=>{
    const ArdayCusub = {
        id:Ardayda.length +1,
        age:req.body.age,
        name:req.body.name,
        phone:req.body.phone
        
    }
    Ardayda.push(ArdayCusub);
    res.send(ArdayCusub)
})

server.put("/Ardayda/:id", (req,res)=>{
    const id = Number(req.params.id)
    const ardadygani = Ardayda.find(c => c.id ===id);
    if(!ardadygani){
        return res.status(404).send("not found")
    }
    ardadygani.name = req.body.name;
    ardadygani.age = req.body.age;
    ardadygani.phone = req.body.phone

    res.send(arda)
})

server.delete("/Ardayda/:id", (req, res) => {
    const id = Number(req.params.id);
    const ardadygani = Ardayda.find(c => c.id === id);
    if (!ardadygani) {
        return res.status(404).send("not found");
    }

    const index = Ardayda.indexOf(ardadygani);
    Ardayda.splice(index, 1);

    res.send(ardadygani);
});


 server.listen(port,()=>{
    console.log(`your server is running ${port}`)
 }) 
