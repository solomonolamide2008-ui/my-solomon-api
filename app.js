const express = require('express');
const app = express()
app.use(express.json());



let products =[
    {
        id: 1, name: "Wireless Headphones", price:59.99, stock:15
    },
    
    {
        id: 2, name: "Wireless Headphones", price:89.99, stock:8
    },
    
    {
        id: 3, name: "Ergonomic Mouse", price:45.00, stock:22
    },
    
];

app.get('/api/products',(req,res)=>{
    res.status(200).json(products);
})

app.get('/api/products/:id',(req,res)=>{
    const productId = parseInt(req.params.id);
    const product = users.find(p=> p.id === productId);
    if(!product){
        return
  res.status(404).json({message: "Product not found"});
    }
  res.status(200).json(product)
});


app.post('/apt/products',(req,res)=>{
    const { name,price,stock}=req.body;
// check if name is missing
    if (!name){
        return
    res.status(400).json({message:"Product name is required"})
    };
    

// check if price is missing
    if (!price){
        return
    res.status(400).json({message:"Product price is required"})
    };


    const newProduct ={
        id: products.length + 1,
        name: name,
        price: parseFloat(price),
        stock: stock ?
parseInt(stock):0
    }
    products.push(newProduct);
    res.status(201).json({ message: "Product added to inventory!", data: newProduct});
});

app.post('/api/checkout',(req,res)=>{
    const {items} = req.body;
 //Expecting an array of objects:[{productId:1, quantity:2}]
    if (!items){
        return
    res.status(400).json({ message: "Your shopping cart is empty"});
    }
    let totalCost = 0;
    let recieptItems =[];
    //Loop through items in the cart to calculate total
    items.forEach(cartItem=>{products.find(p=>p.id=== cartItem.productId)
    if (foundProducts){
        const itemTotal = foundProduct.price*cartItem.quantity;
        totalCost += itemTotal;
        recieptItems.push({name:foundProduct.name, quantity:cartItem.quantity , subtotal:itemTotal});
    }
    })    
    res.status(200).json({ message:"Order calculated successfully", reciept:recieptItems , total: totalCost})
});
 
//app.delete('/api/users/:id',(req,res)=>{
   
app.listen(3000,()=>{
    console.log("E-commerce API Server running on http://localhost:3000");
})



