import mongoose from 'mongoose';

import { MONGO_CONNECTION_STRING } from "../config/config"
import { logDatabaseConnectionError, logDatabaseConnected } from '../common/logger';


async function connectToDatabase() {
  try {
    await mongoose.connect(MONGO_CONNECTION_STRING);
    logDatabaseConnected()
  } catch (e: unknown) {
    if (e instanceof Error) {
      logDatabaseConnectionError(e.message)
    }
  }
}
export default connectToDatabase;

