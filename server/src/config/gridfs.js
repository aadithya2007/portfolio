import mongoose from 'mongoose'; import multer from 'multer'; import { GridFsStorage } from 'multer-gridfs-storage'; import { env } from './env.js';
const storage = new GridFsStorage({ url: env.mongoUri, file: (req, file) => ({ bucketName: 'portfolioUploads', filename: `${Date.now()}-${file.originalname}`, metadata: { module: req.body.module || 'portfolio', originalName: file.originalname } }) });
export const upload = multer({ storage, limits: { fileSize: 6 * 1024 * 1024 }, fileFilter: (req, file, cb) => file.mimetype.startsWith('image/') ? cb(null, true) : cb(new Error('Only image uploads are allowed')) });
export function bucket(){ return new mongoose.mongo.GridFSBucket(mongoose.connection.db, { bucketName: 'portfolioUploads' }); }
