import express from 'express';
import { json } from 'body-parser';
import { setAuthRoutes } from './routes/authRoutes';
import { setUserRoutes } from './routes/userRoutes';
import { setScheduleRoutes } from './routes/scheduleRoutes';
import { setContestRoutes } from './routes/contestRoutes';
import { initializeDatabase } from './database/sqlite';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(json());
app.use(express.static('public'));

initializeDatabase();

setAuthRoutes(app);
setUserRoutes(app);
setScheduleRoutes(app);
setContestRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});