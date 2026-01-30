import { Controller, Get, Inject } from '@nestjs/common';
import { RedisContract } from './contracts/reids.contract';
import { REDIS_CLIENT } from '../core/redis/redis.provider';
import { createClient } from 'redis';

type TypeOfRedisClient = ReturnType<typeof createClient>;

@Controller('redis')
export class RedisController {
  constructor(
    private readonly redisContract: RedisContract,
    @Inject(REDIS_CLIENT) private readonly redisClient: TypeOfRedisClient,
  ) {}
  @Get('get')
  async getValue() {
    // normal get using get
    const getValue = await this.redisContract.get();

    // get multiple value using mGet
    const mulValue = await this.redisClient.mGet(['key1', 'key2'])

    console.log('value get successfully');
    return { getValue: getValue, mulValue: mulValue };
  }

  @Get('set')
  async setValue() {
    // normal set using set
    const setName = 'rohan';
    await this.redisContract.set(setName);
    console.log('value set successfully.');

    //   multiple set using mSet. Useful for storing object
    await this.redisClient.mSet({
      key1: 'value1',
      key2: 'value2',
    });
    return { setValue: setName };
  }
}
