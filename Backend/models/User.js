const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true, min: 13, max: 120 },
  height: { type: Number, required: true, min: 100, max: 250 },
  weight: { type: Number, required: true, min: 30, max: 300 },
  gender: { 
    type: String, 
    required: true, 
    enum: ['male', 'female', 'non-binary', 'prefer-not-to-say'] 
  },
  fitnessGoal: { 
    type: String, 
    required: true,
    enum: ['general', 'weight-loss', 'muscle-gain', 'endurance', 'flexibility'] 
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
