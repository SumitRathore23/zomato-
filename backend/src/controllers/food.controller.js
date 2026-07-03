const foodModel = require('../models/food.model');
const storageService = require('../services/storage.service');
const {v4: uuid} = require('uuid');
const jwt = require('jsonwebtoken');
const foodPartnerModel = require('../models/foodpartner.model');

async function createFood(req, res) {

    console.log(req.body);
    console.log(req.file);

    if (!req.file) {
        return res.status(400).json({
            message: "File not received"
        });
    }

    const fileUploadResult = await storageService.uploadFile(
        req.file.buffer,
        uuid()
    );

    const foodItem = await foodModel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileUploadResult.url,
        foodPartner: req.foodPartner._id
    });

    console.log(foodItem);

    res.status(201).json({
        message: "Food Item Created Successfully",
        food: foodItem
    });
}


async function getFoodItem(req, res) {
    let query = {};
    const token = req.cookies?.token;

    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const foodPartner = await foodPartnerModel.findById(decoded.id);
            if (foodPartner) {
                query.foodPartner = foodPartner._id;
            }
        } catch (err) {
            // Ignore token verification errors since route can be accessed publicly/by users
        }
    }

    const foodItem = await foodModel.find(query);
    res.status(200).json({
        message: "Food Item Fetch Successfully",
        food: foodItem
    });
}



module.exports = {
    createFood,
    getFoodItem
}