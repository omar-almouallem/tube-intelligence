import express from 'express';
import session from "express-session"
import * as path from 'path';

import passport from 'passport';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import connectToDatabase from './infrastructure/db.provider';
import { PORT } from './config/config';
import { logServerStart } from './common/logger';
import authRoutes from './modules/auth/auth.controller';
import channelRoutes from "./modules/youtube/channel/channel.controller"
import videosRoutes from "./modules/youtube/videos/videos.controller"
import commentRoutes from "./modules/youtube/comments/comments.controller"
import { setupGoogleStrategy } from './modules/auth/google.strategy';
import { initSentimentModel } from "./modules/sentiment/sentiment.service";

setupGoogleStrategy();
initSentimentModel();


const app = express();
app.use(express.json());

app.use(
  session({
    secret: 'secretKey',
    resave: false,
    saveUninitialized: true,
  }),
);


const cors = require('cors');
app.use(cookieParser());
app.use(cors());
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use(passport.initialize());
app.use(passport.session());
app.get('/api', (req, res) => {
  res.send({ message: 'Welcome to backend!' });
});
app.use('/auth', authRoutes);
app.use('/', channelRoutes);
app.use('/', videosRoutes);
app.use('/', commentRoutes);


async function server() {
  try {
    await connectToDatabase()

    app.listen(PORT, () => {
      console.log(logServerStart(PORT));
    })
  } catch (error) {
    console.log(error)
  }
}

server()