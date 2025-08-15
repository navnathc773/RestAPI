import express from "express";
import dotenv from "dotenv";
import router from "./Routes/routes.js";

dotenv.config();

const port =3000;
const app = express();

console.log(port);

app.use("/api/products", router);

app.get("/", (req, res) => {
    res.send("<h1>Hi I am live</h1>");
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
