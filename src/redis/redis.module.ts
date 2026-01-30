import { Module } from '@nestjs/common';
import { RedisController } from './redis.controller';
import { RedisService } from './redis.service';
import { CoreModuleModule } from '../core/core.module';
import { RedisContract } from './contracts/reids.contract';

@Module({
  imports: [CoreModuleModule],
  controllers: [RedisController],
  providers: [{
    provide: RedisContract,
    useClass: RedisService
  }],
})
export class RedisModule {}
