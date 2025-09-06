// models/workoutModel.js
const mongoose = require('mongoose'); // 1. Correct require statement

const Schema = mongoose.Schema; // 2. Get Schema constructor

const workoutSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    reps: {
        type: Number,
        required: true
    },
    load: {
        type: Number,
        required: true
    }
}, { timestamps: true }); // 3. Add timestamps for createdAt & updatedAt

module.exports = mongoose.model('Workout', workoutSchema); // 4. Export the model
