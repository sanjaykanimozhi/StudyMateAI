const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

app.post("/chat", async (req, res) => {
    try {
        const { messages } = req.body;

        const response = await client.responses.create({
            model: "gpt-4.1-mini",
            instructions: "You are StudyMate AI, a helpful general AI assistant. Answer questions about all subjects, science, animals, maths, technology, programming and general knowledge. Understand Tamil and English. Explain clearly.",
            input: messages
        });

        res.json({
            reply: response.output_text
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Unable to connect to AI."
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`StudyMate AI is running on port ${PORT}`);
});

