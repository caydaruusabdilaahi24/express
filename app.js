const express = require("express");
const app = express();
const port = 3000;

 
app.use((req, res, next) => {
    console.log(`waa uu shaqaynayaa `);
    console.log("su fiican")
  
    next();
});

app.get("/", (req,res)=>{
    res.send("hello")

})







app.listen(port, () => {
    console.log(`Appkaagu wuxuu si fiican ugu kacayaa ${port}`);
});
