import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: parseInt(process.env.PORT || '3000', 10),
  dataserviceBaseUrl: process.env.DATASERVICE_BASE_URL || 'https://example.test',
  dataserviceToken: process.env.DATASERVICE_TOKEN || 'change-me',
};

export function assertEnv() {
  if (!process.env.DATASERVICE_TOKEN) {
    console.warn('DATASERVICE_TOKEN not set. Using placeholder token for development.');
  }
}
