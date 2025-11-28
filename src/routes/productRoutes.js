import express from "express";
import { getProducts, addProduct, deleteProduct, editProduct, patchProduct } from "../controllers/productController.js";

const router = express.Router();

router.get("/", getProducts);
router.post("/addProduct", addProduct);
router.delete("/delete/:id", deleteProduct);
router.put("/update/:id",editProduct)

router.patch("/patch/:id", patchProduct)
export default router;
