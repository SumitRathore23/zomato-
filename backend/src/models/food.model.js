const mongoose = require('mongoose');
const foodPartnerModel = require('./foodpartner.model');

const foodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
    },
    video: {
        type: String,
        required: true
    },
    foodPartner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "foodpartner",
        required: false
    }
});

const foodModel = mongoose.model('food', foodSchema);

module.exports = foodModel;