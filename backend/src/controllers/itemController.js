const Item = require('../models/Item');

// Create new item
exports.createItem = async(req, res) => {
    try {
        const { title, description, type, itemType, contact } = req.body;

        const item = new Item({
            title,
            description,
            type,
            itemType,
            contact,
            user: req.user.id
        });

        await item.save();
        res.status(201).json(item);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Get all items with filters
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

        const items = await Item.find(filter)
            .populate('user', 'name email')
            .sort({ date: -1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get single item by ID
exports.getItemById = async(req, res) => {
    try {
        const item = await Item.findById(req.params.id)
            .populate('user', 'name email');

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        res.json(item);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update item
exports.updateItem = async(req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        // Check if user owns the item
        if (item.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        const updatedItem = await Item.findByIdAndUpdate(
            req.params.id,
            req.body, { new: true }
        );

        res.json(updatedItem);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete item
exports.deleteItem = async(req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        // Check if user owns the item
        if (item.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await item.remove();
        res.json({ message: 'Item removed' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};