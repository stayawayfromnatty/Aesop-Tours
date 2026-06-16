const express = require('express');
const path = require('path');
const app = express();

// Render assigns a dynamic port via the PORT environment variable
const port = process.env.PORT || 3000;

// Serve all static files (HTML, CSS, JS, Images) from the root directory
app.use(express.static(__dirname));

// Send index.html when a user visits the root URL
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
    console.log(`Aesop Tours website running successfully on port ${port}`);
});
