
let products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 20000 },
];


export const getProducts = (req,res) =>
{
    res.json(products);
}

// export const addProduct = (req,res) =>
// {
    
//     const {name,price} = req.body(); // asking for name and price of product from user.
//     const newProduct = {id : Date.now(),name,price};    
//     products.push(newProduct);
//     res.status(201).json(newProduct);

// }

export const addProduct = (req, res) => {
  const { name, price } = req.body;  // FIXED

  const newProduct = {
    id: Date.now(), // unique ID
    name,
    price
  };

  products.push(newProduct);

  res.status(201).json({
    message: "Product added",
    product: newProduct
  });
};


export const deleteProduct = (req,res) =>
{
    const {id} = req.params;
    products = products.filter((item)  => item.id !== Number(id));
    res.json({message :"Product Deleted"});
}


// edit a product

export const editProduct = (req, res) => {

  const { id } = req.params;  // get product id from URL
  const { name, price } = req.body; // get new values from user

  // find product index inside the array
  const productIndex = products.findIndex(item => item.id === Number(id));

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  // update the product
  products[productIndex] = { 
    id: Number(id),
    name: name || products[productIndex].name,
    price: price || products[productIndex].price 
  };

  res.json({ message: "Product updated", product: products[productIndex] });
};


// patch product

export const patchProduct = (req,res) =>
{
  const {id} = req.params;
  const updates = req.body;

  // finding index of product to be patched
  const productIndex = products.findIndex((item) => item.id === Number(id));

  if(productIndex === -1){
    return res.status(404).json({message : "Product not exists"});
  }

  products[productIndex] = {
    ...products[productIndex],
    ...updates,
  };

  res.json({
    message: "Product part updated", updates : products[productIndex]
  });


}