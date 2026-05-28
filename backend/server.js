import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/restaurantDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.post("/place-order", async (req, res) => {

    console.log(req.body);

    res.json({
        message: "Order placed successfully"
    });
});

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});