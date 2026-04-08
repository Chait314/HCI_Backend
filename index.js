require('dotenv').config(); // load env variables

const express = require('express');

const app = express();
app.use(express.json());
const cors = require('cors');
app.use(cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true
}));


app.post('/chat', async (req, res) => {
    try {
        const { message } = req.body;

        console.log(req.body);

        const response = await fetch('http://localhost:11434/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'llama3.2',
                messages: [
                    { role: 'user', content: message }
                ],
                stream: false
            })
        });

        const data = await response.json();
        //console.log(data);

        res.json({
            reply: data.message.content
        });

        console.log(data.message.content);

    } catch (err) {
        console.error(err);
        res.status(500).send("Error");
    }
});

app.get('/', async (req, res) => {
    try {
        console.log("Hello port 3000!");

    } catch (err) {
        console.error(err);
        res.status(500).send("Error connecting to Ollama");
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});