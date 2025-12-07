const express = require("express");
const app = express();
const PORT = 3000;

const createInteraction = require("./api/createInteraction");

app.use(express.json());

// Route
app.post("/interactions", createInteraction);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

// Sample get route
app.get("/",(req,res)=>{
    res.send("this is the root page");
});
