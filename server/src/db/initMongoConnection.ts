import mongoose from 'mongoose';
import { getEnvVar } from '../utils/getEnvVar';
import { envVars } from '../constants/envVars';

export const initMongoConnection = async () => {
  const user = getEnvVar(envVars.MONGODB_USER, '');
  const password = getEnvVar(envVars.MONGODB_PASSWORD, '');
  const cluster = getEnvVar(envVars.MONGODB_URL); 
  const db = getEnvVar(envVars.MONGODB_DB);

  let uri = `mongodb+srv://${user}:${password}@${cluster}/${db}?retryWrites=true&w=majority`;

  try {
    await mongoose.connect(uri);
    await mongoose.connection.db?.admin().command({ ping: 1 });
    console.log('Mongo connection successfully established!');
  } catch (err) {
    console.error('Mongo connection error', err);
    process.exit(1);
  }
};