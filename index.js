import express from "express"


const app = express()
const PORT = 5000

app.get("/", (req, res) => {
    res.send("Hello from root")
})

app.listen(PORT, () => {
    console.log(`App is running on http://localhost:${PORT}`);
})