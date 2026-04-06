require('dotenv').config();
const express = require('express'); 
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const HoldingsModels = require('./model/HoldingsModels.js');

const { PositionsModel } = require("./model/PositionModel.js");

const PORT = process.env.PORT || 3001;
const MONGO_URL = process.env.MONGO_URL;

const app = express();  

app.use(cors({
    origin: ['http://localhost:3000', // frontend
        'http://localhost:3002',// dashboard
        "https://zentra-lyart.vercel.app",
        "https://zentra-git-main-vikashsingh011s-projects.vercel.app",
        "https://zentra-cmhy3ee8f-vikashsingh011s-projects.vercel.app"
    ],
    credentials: true
}));
app.use(bodyParser.json());


app.get("/allHoldings", async (req, res) => {
    let allHoldings = await HoldingsModels.find({});
    res.json(allHoldings);
});

app.get("/allPositions", async (req, res) => {
    let allPositions = await PositionsModel.find({});
    res.json(allPositions);
});

mongoose.connect(MONGO_URL)
.then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
})
.catch(err => console.log(err));