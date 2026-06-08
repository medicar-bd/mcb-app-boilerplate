declare const process: { env: { [key: string]: string | undefined } };
const API_CLIENT_URL = process.env.API_CLIENT_URL;

export { API_CLIENT_URL };
