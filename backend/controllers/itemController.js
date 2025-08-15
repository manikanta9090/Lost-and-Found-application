const Item = require('../models/Item');

// Post new item
exports.createItem = async(req, res) => {
    try {
        const item = new Item(req.body);
        await item.save();
        res.status(201).json(item);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Get items with filters
exports.getItems = async(req, res) => {
    try {
        const { type, itemType, startDate, endDate } = req.query;
        let filter = {};
        if (type) filter.type = type;
        if (itemType) filter.itemType = itemType;
        if (startDate || endDate) {
            filter.date = {};
            if (startDate) filter.date.$gte = new Date(startDate);
            if (endDate) filter.date.$lte = new Date(endDate);
        }
        const items = await Item.find(filter).sort({ date: -1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};