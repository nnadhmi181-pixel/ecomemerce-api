import { Router } from "express";
import products from "../data/products.js";

const productsRouter = Router();

// Get All Products
productsRouter.get("/", (req, res, next) => {
  try {
    return res.status(200).json({ count: products.length, products });
  } catch (error) {
    next(error);
  }
});

// Create a Product
productsRouter.post("/", (req, res, next) => {
  try {
    const { name, description, price, stock, category_id } = req.body;
    if (!name || !description || !price || !stock || !category_id) {
      const error = new Error("All field are required");
      error.statusCode = 400;
      throw error;
    }
    const newProduct = {
      id: products.length + 1,
      name,
      description,
      price,
      stock,
      category_id,
    };
    products.push(newProduct);

    return res.status(201).json({ success: true, newProduct });
  } catch (error) {
    next(error);
  }
});

productsRouter.get("/:id", (req, res, next) => {
  try {
    const productId = parseInt(req.params.id);
    const product = products.find((product) => product.id === productId);
    if (!product) {
      const error = new Error("No product found");
      error.statusCode = 404;
      throw error;
    }
    return res.status(200).json({ success: true, product });
  } catch (error) {
    next(error);
  }
});

productsRouter.put("/:id", (req, res, next) => {
  try {
    const productId = parseInt(req.params.id);
    const { name, description, price, stock, category_id } = req.body;
    const productIndex = products.findIndex(
      (product) => product.id === productId,
    );
    if (productIndex === -1) {
      const error = new Error("No product found");
      error.statusCode = 404;
      throw error;
    }
    if (!name || !description || !price || !stock || !category_id) {
      const error = new Error("All field are required");
      error.statusCode = 400;
      throw error;
    }
    products[productIndex] = {
      id: productId,
      name,
      description,
      price,
      stock,
      category_id,
    };
    return res
      .status(200)
      .json({ success: true, product: products[productIndex] });
  } catch (error) {
    next(error);
  }
});

productsRouter.delete("/:id", (req, res, next) => {
  try {
    const productId = parseInt(req.params.id);
    const productIndex = products.findIndex(
      (product) => product.id === productId,
    );
    if (productIndex === -1) {
      const error = new Error("No product found");
      error.statusCode = 404;
      throw error;
    }

    const deleteProduct = products.splice(productIndex, 0)[1]
    return res.status(200).json({success: true, product: deleteProduct})
  } catch (error) {
    next(error);
  }
});

export default productsRouter;
