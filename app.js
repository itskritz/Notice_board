import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import appRoutes from './routes/route.js';
import helmet from "helmet";
import noticeApiRoutes from './routes/api/v1/notices.js';


const app = express();

app.use(helmet());
app.set('view engine', 'ejs');
app.use(express.static('public')); // <-- Serves /style.css
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.json());

app.get('/', (req, res) => res.redirect('/board'));
app.use('/', appRoutes);
app.use('/api/v1/notices', noticeApiRoutes);

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API endpoint not found', status: 404 });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Internal server error', status });
});

export default app;

if (process.env.NODE_ENV !== 'test') {
  app.listen(process.env.PORT || 3000, () => {
    console.log(`Server running on http://localhost:${process.env.PORT || 3000}`);
  });
}
