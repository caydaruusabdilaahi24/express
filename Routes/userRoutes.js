const express = require("express")
const router = express.Router()


router.use((req,res,next)=>{
  console.log("waa uu shaqaynayaa");
  console.log("si fiican");
  next();
})

router.get("/", (req, res) => {
  res.send("hello ka timid router folder-ka!");
});

module.exports = router;