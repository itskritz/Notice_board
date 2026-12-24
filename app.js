import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import appRoutes from './routes/route.js';
import helmet from "helmet";

const app = express();

app.use(helmet());
app.set('view engine', 'ejs');
app.use(express.static('public')); // <-- Serves /style.css
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get('/', (req, res) => res.redirect('/board'));
app.use('/', appRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong on the server!');
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on http://localhost:${process.env.PORT || 3000}`);
});
