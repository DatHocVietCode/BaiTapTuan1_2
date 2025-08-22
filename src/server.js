import bodyParser from 'body-parser';
import express from 'express';
import connectDB from './config/configdb.js';
import viewEngine from './config/viewEngine.js';
import initWebRoutes from './routes/web.js';

let app = express();

// config app
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
viewEngine(app);
initWebRoutes(app);
// connect to database
connectDB();

let PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    }
);