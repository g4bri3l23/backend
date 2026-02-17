import { Module } from '@nestjs/common';
import { DetallesPedidosService } from './detalles-pedidos.service';
import { DetallesPedidosController } from './detalles-pedidos.controller';

@Module({
  controllers: [DetallesPedidosController],
  providers: [DetallesPedidosService],
})
export class DetallesPedidosModule {}
