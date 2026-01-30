export abstract class RedisContract {
  abstract get(): Promise<string>;
  abstract set(setName: string): Promise<void>;
}