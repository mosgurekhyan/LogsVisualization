import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('hello')
  getHello(): string {
    console.log('GET /hello called');
    return 'Hello from NestJS';
  }
}