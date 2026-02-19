import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Categoria } from './categorias/entities/categoria.entity';
import { Producto } from './productos/entities/producto.entity';
import { Usuario } from './usuarios/entities/usuario.entity';
import { Pedido } from './pedidos/entities/pedido.entity';
import { DetallesPedido } from './detalles-pedidos/entities/detalles-pedido.entity';
import { UsuariosModule } from './usuarios/usuarios.module';
import { ProductosModule } from './productos/productos.module';
import { PedidosModule } from './pedidos/pedidos.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'c1dw4d3b14n',
      database: 'tiendaabarrotes',
      entities: [Categoria, Producto, Usuario, Pedido, DetallesPedido],
      synchronize: true,
    }),
    UsuariosModule,
    ProductosModule,
    PedidosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
