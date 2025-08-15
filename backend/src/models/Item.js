const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['lost', 'found'],
        required: true
    },
    itemType: {
        type: String,
        required: true
    }, // e.g., 'ID card', 'book'
    date: {
        type: Date,
        default: Date.now
    },
    contact: {
        type: String
    }, // optional
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
});

module.exports = mongoose.model('Item', ItemSchema);