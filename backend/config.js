import 'dotenv/config';

export const PORT = process.env.PORT || 5555;
export const mongoDBURL = process.env.MONGODB_URL;

if (!mongoDBURL) {
    throw new Error('MONGODB_URL is not set. Copy backend/.env.example to backend/.env and fill it in.');
}
