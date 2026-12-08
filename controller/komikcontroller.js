const db = require('../models');

async function getAllKomik(req, res) {
    try {
        const komik = await db.Komik.findAll();
        res.status(200).json(komik);
    } catch (err) {
        console.error('Error retrieving komik:', err);
        res.status(500).json({ error: 'Failed to komik' });
    }
}

async function getKomikById(req, res) {
    const { id } = req.params;
    try {
        const komik = await db.Komik.findByPk(id);
        if (!komik) {
            return res.status(404).json({ error: 'Komik not found' });
        }
        res.status(200).json(komik);
    } catch (err) {
        console.error('Error retrieving komik:', err);
        res.status(500).json({ error: 'Failed to fecth komik by ID' });
    }
}

async function createKomik(req, res) {
    const { title, description, author } = req.body;
    try {
        const newkomik = await db.Komik.create({ title, description, author });
        res.status(201).json(newkomik);
    } catch (err) {
        console.error('Error creating komik:', err.massage)
        res.status(500).json({ error: 'Failed to create komik' });
    }
}

async function updateKomik(req, res) {
    const { id } = req.params;
    const { title, description, author } = req.body;
    try {
        const komik = await db.Komik.findByPk(id);
        if (!komik) {
            return res.status(404).json({ error: 'Komik not found' });
        }
        komik.title = title;
        komik.description = description;
        komik.author = author;
        await komik.save();
        res.status(200).json(komik);
    } catch (err) {
        console.error('Error updating komik:', err,massage);
        res.status(500).json({ error: 'Failed to update komik' });
    }
}

async function deleteKomik(req, res) {
    const { id } = req.params;
    try {
        const komik = await db.Komik.findByPk(id);
        if (!komik) {
            return res.status(404).json({ error: 'Komik not found' });
        }
        await komik.destroy();
        res.status(200).json({ message: 'Komik deleted successfully' });
    } catch (err) {
        console.error('Error deleting komik:', err,massage);
        res.status(500).json({ error: 'Failed to delete komik' });
    }
}

module.exports = {
    getAllKomik,
    getKomikById,
    createKomik,    
    updateKomik,
    deleteKomik
};