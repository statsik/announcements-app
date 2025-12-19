import express, { json } from 'express';
import pino from 'pino-http';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import { getEnvVar } from './utils/getEnvVar';
import { envVars } from './constants/envVars';
import router from './routers/index';
import { notFoundHandler } from './middlewares/notFoundHandler';
import { errorHandler } from './middlewares/errorHandler';
import { swaggerDocs } from './middlewares/swaggerDocs';

const PORT = Number(getEnvVar(envVars.PORT, '3000'));

export const setupServer = () => {
  const app = express();

  app.use(express.json());

  app.use(
    cors({
      origin: true, 
      credentials: true,
    }),
  );

  app.use(
    pino({
      transport: {
        target: 'pino-pretty',
      },
    }),
  );

  app.use('/api-docs', swaggerDocs());

  app.use(cookieParser());

  app.use(router);

  app.use(notFoundHandler);
  app.use(errorHandler);

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};