import { NestFactory } from '@nestjs/core';
import { AppModule } from './src/app.module';

async function test() {
  try {
    console.log('Creating app...');
    const app = await NestFactory.create(AppModule);
    console.log('App created successfully');
    await app.close();
  } catch (err) {
    console.error('FAILED TO CREATE APP:', err);
  }
}

test();
