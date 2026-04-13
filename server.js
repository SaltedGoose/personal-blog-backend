import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 5000;
app.use(express.json());
app.use(cors());

let blogs = [];

app.get("/retrieveblogs", (req, res) => {
    res.json(blogs);
})

app.post("/newblog", (req, res) => {
    console.log(req.body);
})

app.listen(port, "0.0.0.0", () => {
    console.log(`Server listening on Port: ${port}`);
})