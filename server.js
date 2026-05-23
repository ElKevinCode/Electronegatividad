import 'dotenv/config';
import express from "express";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.port || 3001;

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

app.get("/", (req, res) => {
    res.render("index");
});

app.get("/juego", (req, res) => {
    res.render("juego");
});

// 1.2 Arrancar el Servidor
app.listen(port, () => {
    console.log(`Servidor en http://localhost:${port}`);
});