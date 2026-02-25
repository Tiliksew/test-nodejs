const express = require("express");
const app = express();

app.set('trust proxy', true);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/api/v1/", (req,res,next)=>{
   
	res.json({"message":"Welcome to NodeJS X Jenkins"})

});


app.listen(4343,  () => {
    console.log("\x1b[35m",`✅ Server listening on port 4343`);
    console.log("\x1b[0m");
    
  });
