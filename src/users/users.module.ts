import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { ProfileModule } from '../profile/profile.module';

@Module({
  imports: [ProfileModule],
  controllers: [UsersController],
})
export class UsersModule {}
