import {
  Controller,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Delete,
  Get,
} from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { Usuario } from './entities/usuario.entity';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get()
  async findAll(): Promise<Usuario[]> {
    return this.usuariosService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Usuario> {
    return this.usuariosService.findOne(id);
  }

  @Post()
  async crear(@Body() usuarioData: Partial<Usuario>): Promise<Usuario> {
    return this.usuariosService.crear(usuarioData);
  }

  @Delete(':id')
  async eliminar(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.usuariosService.eliminar(id);
  }

  @Post('verificar-password')
  async verificarPassword(
    @Body('password') password: string,
    @Body('hash') hash: string,
  ): Promise<{ valida: boolean }> {
    const valida = await this.usuariosService.verificarPassword(password, hash);
    return { valida };
  }
}
