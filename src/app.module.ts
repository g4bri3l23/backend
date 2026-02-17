import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import [ TypeOrmMOdule ] from '@nestjs/typeorm';
import { DataSource } from 'typeorm'
import { CategoriasModule } from './categorias/categorias.module';
import { ProductosModule } from './productos/productos.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { PedidosModule } from './pedidos/pedidos.module';
import { DetallesPedidosModule } from './detalles-pedidos/detalles-pedidos.module';

@Module({
  imports: [TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 3306,
      username: 'postgres',
      password: '1234',
      database: 'tiendaabarrotes',
      entities: [],
      synchronize: true,, CategoriasModule, ProductosModule, UsuariosModule, PedidosModule, DetallesPedidosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  constructor(private dataSource: DataSource){}
}
