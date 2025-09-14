import express from "express";

const app = express();

// Use express.json() middleware to parse JSON bodies
app.use(express.json());

const port = 3001;

app.post("/", (req, res) => {
    res.status(200).json({
        message: "server is working"
    });
});

app.listen(port, () => {
    console.log("Server is running on port", port);
});
