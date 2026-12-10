
const express = require("express");
const { body, validationResult } = require("express-validator");

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

const router = express.Router();


const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }

    next();
};


router.post(
    "/register",
    [
        body("name").trim().isLength({ min: 2, max: 50 }),
        body("email").trim().isEmail().normalizeEmail(),
        body("password").isLength({ min: 8 })
    ],
    validateRequest,
    registerUser
);


router.post(
    "/login",
    [
        body("email").trim().isEmail().normalizeEmail(),
        body("password").notEmpty()
    ],
    validateRequest,
    loginUser
);

module.exports = router;
