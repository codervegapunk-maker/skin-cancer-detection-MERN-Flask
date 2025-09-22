const User = require("../models/userModel");
const ResultMap = require("../models/resultMapModel");
const { generateJwtToken } = require("../services/auth");
const { join, dirname } = require("path");
const { readFileSync, createReadStream } = require("fs");
const axios = require("axios");
const fs = require("fs");
const { uuid } = require("uuidv4");
const FormData = require("form-data");

const FLASK_SERVER_ENDPOINT = "http://127.0.0.1:5000/predict"; // safer with 127.0.0.1

// --------------------- SIGN UP ---------------------
async function handleSignUp(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ error: "Please fill out all the fields!" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "User with this email id already exists!" });
        }

        const newUser = await User.create({ name, email, password });
        const token = generateJwtToken(newUser);

        if (token) {
            res.cookie("token", token, {
                path: "/",
                expires: new Date(Date.now() + 7 * 24 * 3600000), // 7 days
            });
            return res.status(201).json({ msg: "Success" });
        }

        return res.status(500).json({ error: "Something went wrong" });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
}

// --------------------- LOGIN ---------------------
async function handleLogin(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "Please fill out all the fields!" });
        }

        const existingUser = await User.findOne({ email });
        if (!existingUser || existingUser.password !== password) {
            return res.status(400).json({ error: "Invalid email or password!" });
        }

        const token = generateJwtToken(existingUser);
        if (token) {
            res.cookie("token", token, {
                path: "/",
                expires: new Date(Date.now() + 7 * 24 * 3600000),
            });
            return res.status(201).json({ msg: "Success" });
        }

        return res.status(500).json({ error: "Something went wrong" });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
}

// --------------------- AUTHENTICATE ---------------------
async function handleAuthenticate(req, res) {
    try {
        const user = await User.findById(req.userId);
        if (!user) return res.status(404).json({ error: "User not found" });

        return res.status(200).json({
            msg: "Authenticated",
            _id: user._id,
            name: user.name,
            email: user.email,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
}

// --------------------- TAKE TEST ---------------------
async function handleTakeTest(req, res) {
    try {
        if (!req.file) return res.status(400).json({ error: "No file uploaded" });

        const filePath = join(dirname(__dirname), "uploads", req.file.filename);

        const form = new FormData();
        form.append("image", createReadStream(filePath));

        const response = await axios.post(FLASK_SERVER_ENDPOINT, form, {
            headers: form.getHeaders(),
        });

        if (response.status === 200) {
            const prediction = response.data;

            await User.findByIdAndUpdate(req.userId, {
                image: readFileSync(filePath),
                imageType: req.file.mimetype,
                resultPredictedClass: prediction.predicted_class,
                resultPredictedProb: prediction.prediction_probability,
            });

            return res.status(200).json({ msg: "Success" });
        }

        return res.status(500).json({ msg: "Something went wrong with Flask server" });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
}

// --------------------- TEST RESULTS ---------------------
async function handleTestResults(req, res) {
    try {
        const user = await User.findById(req.userId);
        if (!user) return res.status(404).json({ error: "User not found" });

        return res.status(200).json({
            image: user.image?.toString("base64"),
            imageType: user.imageType,
            prediction: user.resultPredictedClass,
            predictionConfidence: user.resultPredictedProb,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
}

// --------------------- SHARED TEST RESULTS ---------------------
async function handleSharedTestResults(req, res) {
    try {
        const { key } = req.params;
        const resultMap = await ResultMap.findOne({ key });

        if (!resultMap) return res.status(400).json({ error: "Invalid Key" });

        const user = await User.findById(resultMap.userId);
        if (!user) return res.status(404).json({ error: "User not found" });

        return res.status(200).json({
            image: user.image?.toString("base64"),
            imageType: user.imageType,
            prediction: user.resultPredictedClass,
            predictionConfidence: user.resultPredictedProb,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
}

// --------------------- SHARE RESULTS ---------------------
async function handleShareResults(req, res) {
    try {
        const map = await ResultMap.create({
            key: uuid(),
            userId: req.userId,
        });

        return res.status(200).json({ path: `/${map.key}` });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: err.message });
    }
}

// --------------------- LOGOUT ---------------------
function handleLogout(req, res) {
    res.clearCookie("token");
    return res.status(200).json({ msg: "Success" });
}

module.exports = {
    handleSignUp,
    handleLogin,
    handleAuthenticate,
    handleTakeTest,
    handleTestResults,
    handleSharedTestResults,
    handleShareResults,
    handleLogout,
};
