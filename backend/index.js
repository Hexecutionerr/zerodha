require('dotenv').config();
const dns = require('dns');
// Set public DNS to prevent SRV lookup failures on Windows / ISP networks
try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (e) {
  // Ignore if custom DNS servers cannot be set
}

const express = require ("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const {HoldingsModel} = require("./model/HoldingsModel");
const {PositionsModel} = require("./model/PositionsModel");
const {UsersModel} = require("./model/UsersModel");
const {OrdersModel} = require("./model/OrdersModel");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get('/allHoldings', async(req , res) =>{
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get('/allPositions', async(req , res) =>{
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

app.post('/newOrder', async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body;
    const newOrder = new OrdersModel({ name, qty, price, mode });
    await newOrder.save();
    res.status(201).json({ message: "Order placed successfully", order: newOrder });
  } catch (err) {
    console.error("Order placement error:", err);
    res.status(500).json({ error: "Order placement failed", details: err.message });
  }
});

app.post('/signup', async (req, res) => {
  try {
    const { email, name, password } = req.body;
    const user = new UsersModel({ email, name });
    const registeredUser = await UsersModel.register(user, password);
    res.status(200).json({ message: "Signup Successful", user: registeredUser });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Signup Failed", details: err.message });
  }
});

app.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }
    const authenticate = UsersModel.authenticate();
    authenticate(email, password, (err, user, msg) => {
      if (err) {
        return res.status(500).json({ error: "Login failed", details: err.message });
      }
      if (!user) {
        return res.status(401).json({ error: "Invalid email or password", details: msg?.message || "Invalid credentials" });
      }
      res.status(200).json({ message: "Login Successful", user });
    });
  } catch (err) {
    res.status(500).json({ error: "Login failed", details: err.message });
  }
});

const connectDB = async () => {
  if (uri) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
      console.log("MongoDB Atlas Connected successfully");
      return;
    } catch (err) {
      console.error("MongoDB Atlas connection failed:", err.message);
      console.log("Falling back to local MongoDB (mongodb://127.0.0.1:27017/zerodha)...");
    }
  }
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/zerodha");
    console.log("Local MongoDB Connected successfully (mongodb://127.0.0.1:27017/zerodha)");
  } catch (localErr) {
    console.error("Local MongoDB connection failed:", localErr.message);
  }
};

app.listen(PORT, async () => {  
  console.log(`App started on port ${PORT}`);   
  await connectDB();
});
