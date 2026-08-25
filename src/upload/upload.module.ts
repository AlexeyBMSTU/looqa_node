import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { diskStorage } from 'multer';
import { UploadController } from './upload.controller';
import * as path from 'path';
import * as fs from 'fs';

@Module({
  imports: [
    MulterModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        storage: diskStorage({
          destination: (req, file, cb) => {
            const isAvatar = req.path.includes('avatar');
            const uploadDir = configService.get('UPLOAD_DIR', './uploads');
            const dir = isAvatar
              ? path.join(uploadDir, 'avatars')
              : path.join(uploadDir, 'attachments');
            fs.mkdirSync(dir, { recursive: true });
            cb(null, dir);
          },
          filename: (_req, file, cb) => {
            // Берём только расширение из оригинального имени, само имя генерируем безопасно
            const ext = path.extname(file.originalname) || '';
            const safeName = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}${ext}`;
            cb(null, safeName);
          },
        }),
        limits: { fileSize: configService.get<number>('MAX_FILE_SIZE', 20971520) },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [UploadController],
})
export class UploadModule {}
