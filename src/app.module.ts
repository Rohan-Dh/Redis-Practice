import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import IndexConfig from './config/index.config';
import { CoreModuleModule } from './core/core.module';
import { RedisModule } from './redis/redis.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: IndexConfig,
    }),
    RedisModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
