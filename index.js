import express from "express";
import productRoutes from "./src/routes/productRoutes.js";

const app = express(); // REQUEST HITS HERE


// middleware
app.use(express.json()); // CONVERT BODY TEXT  -> JSON

app.use("/api", productRoutes); // TELL WHERE REQUEST SHOULD NEXT GO LIKE... ENDPOINT

app.listen(3000, () => console.log("Server running on port 3000"));
