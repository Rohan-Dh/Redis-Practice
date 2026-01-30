import { ConfigService } from '@nestjs/config';
import { createClient } from 'redis';

export const REDIS_CLIENT = 'REDIS_CLIENT';

export const RedisProvider = {
  provide: REDIS_CLIENT,
  inject: [ConfigService],
  useFactory: async (config: ConfigService) => {
    const client = createClient({
      url: config.getOrThrow<string>('redis.url'),
    });

    client.on('error', (err) => {
      console.log('Redis connection error encountered: ', err);
    });
    await client.connect();
    console.log(`Redis connection successful, url: ${config.getOrThrow<string>('redis.url')}`);
    return client;
  }
}