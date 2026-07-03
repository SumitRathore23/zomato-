const express = require('express');

const {
    authFoodPartnerMiddleware,
    authUserMiddleware
} = require('../middleware/auth.middleware');

const router = express.Router();

const multer = require('multer');

const {
    createFood,
    getFoodItem
} = require('../controllers/food.controller');

const upload = multer({
    storage: multer.memoryStorage(),
});

// POST /api/food/
router.post(
    '/',
    authFoodPartnerMiddleware,
    upload.single("file"),
    createFood
);

// GET /api/food/[protected]
router.get(
    '/',
    getFoodItem
);

module.exports = router;