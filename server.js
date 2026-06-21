import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const PORT = process.env.PORT || 2300;
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use('/src', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/css')));

app.get('/', (req, res)=>{
    res.sendFile(path.join(__dirname, "pages/home.html"));
});

app.listen(PORT, ()=> console.log(`The server is running on port ${PORT}`));