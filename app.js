const express = require("express");
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Sample furniture data
let furniture = [
  { id: 1, name: "Sofa Set", price: 25000 },
  { id: 2, name: "Dining Table", price: 18000 },
  { id: 3, name: "King Size Bed", price: 30000 }
];

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to the Furniture Store API 🚀");
});

// Get all furniture
app.get("/furniture", (req, res) => {
  res.json(furniture);
});

// Get one furniture item by ID
app.get("/furniture/:id", (req, res) => {
  const item = furniture.find(f => f.id === parseInt(req.params.id));
  
  if (!item) return res.status(404).send("Furniture not found");

  res.json(item);
});

// Add new furniture
app.post("/furniture", (req, res) => {
  const newItem = {
    id: furniture.length + 1,
    name: req.body.name,
    price: req.body.price
  };
  
  furniture.push(newItem);
  res.status(201).json(newItem);
});

// Update furniture item
app.put("/furniture/:id", (req, res) => {
  const item = furniture.find(f => f.id === parseInt(req.params.id));

  if (!item) return res.status(404).send("Furniture not found");

  item.name = req.body.name;
  item.price = req.body.price;

  res.json(item);
});

// Delete furniture item
app.delete("/furniture/:id", (req, res) => {
  const itemIndex = furniture.findIndex(f => f.id === parseInt(req.params.id));

  if (itemIndex === -1) return res.status(404).send("Furniture not found");

  const deletedItem = furniture.splice(itemIndex, 1);
  res.json(deletedItem);
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Furniture API running on http://localhost:${PORT}`);
});

