import { Inject, Injectable } from '@nestjs/common';
import { REDIS_CLIENT } from '../core/redis/redis.provider';
import { createClient } from 'redis';
import { RedisContract } from './contracts/reids.contract';

type TypeOfRedisClient = ReturnType<typeof createClient>

@Injectable()
export class RedisService implements RedisContract {
  constructor(
    @Inject(REDIS_CLIENT) private readonly redisClient: TypeOfRedisClient,
  ) {}

  async get(): Promise<string> {
    const userName = await this.redisClient.get('user:1');
    if(!userName) return '';
    return userName;
  }
  async set(setName: string): Promise<void> {
    console.log(setName);
    await this.redisClient.set('user:1', setName);
  }
}
