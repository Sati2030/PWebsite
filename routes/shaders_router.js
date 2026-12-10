const express = require("express");
const path = require("path");
const fs = require("fs/promises");
const router = express.Router()

router.get("/:type",async (req,res) => {
    let file
    console.log(req.params.type);
    if(req.params.type == "vertex") file = "vertex.vert";
    else if(req.params.type == "fragment") file = "fragment.frag";
    else return res.status(404).send("Unknown shader type");

    try{
	const src = await fs.readFile(path.join(__dirname,"..","public","shaders",file),"utf-8");
	res.type("text/plain").send(src);
    } catch (e){
	res.status(500).send("Could not read shader");
    }
        
});




module.exports = router;
