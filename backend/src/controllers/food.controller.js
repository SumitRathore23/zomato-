const foodModel = require('../models/food.model');
const storageService = require('../services/storage.service');
const {v4: uuid} = require('uuid');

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
        video: fileUploadResult.url
    });

    console.log(foodItem);

    res.status(201).json({
        message: "Food Item Created Successfully",
        food: foodItem
    });
}


async function getFoodItem(req, res) {

    const foodItem = await foodModel.find();
    res.status(200).json({
        message: "Food Item Fetch Successfully",
        food: foodItem
    });
}



module.exports = {
    createFood,
    getFoodItem
}