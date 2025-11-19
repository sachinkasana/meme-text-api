const geminiService = require("../services/gemini.service");

const getMeme = async (req, res, next) => {
    try {
        const { topic } = req.query;

        if (!topic) {
            return res.status(400).json({ error: "Topic query parameter is required" });
        }

        const memeText = await geminiService.generateMemeText(topic);
        res.json(memeText);
    } catch (error) {
        next(error);
    }
};

module.exports = { getMeme };
