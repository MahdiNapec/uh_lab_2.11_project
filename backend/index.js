import express from "express";
import cors from 'cors';
const app = express() 

app.use(cors());

app.get("/", (req, res) => {
	console.log("request received"); 
	res.send({message: "secret message backend"});
});


app.listen(3000, () => {
	console.log("the server is running on port 3000");
});