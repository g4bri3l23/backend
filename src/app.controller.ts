import { AppService } from './app.service';
import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
  @Get()
  getHello(): string {
    return 'API de Tienda de Abarrotes funcionando!  ';
  }

  @Get('status')
  getStatus(): { status: string; timestamp: string } {
    return this.appService.getStatus(); // <-- OTRO MÉTODO DEL SERVICIO
  }
}
