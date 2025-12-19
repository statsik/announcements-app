import { TEMP_UPLOAD_DIR } from './constants/paths';
import { initMongoConnection } from './db/initMongoConnection';
import { setupServer } from './server';
import { createDirIfNotExists } from './utils/createDirIfNotExists';

await initMongoConnection();
await createDirIfNotExists(TEMP_UPLOAD_DIR);
setupServer();
