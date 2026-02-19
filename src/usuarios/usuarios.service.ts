import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private usuariosRepository: Repository<Usuario>,
  ) {}

  async findAll(): Promise<Usuario[]> {
    return this.usuariosRepository.find();
  }

  async findOne(id: number): Promise<Usuario> {
    const usuario = await this.usuariosRepository.findOne({
      where: { idUsuario: id },
    });

    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    return usuario;
  }

  async crear(usuarioData: Partial<Usuario>): Promise<Usuario> {
    const usuario = this.usuariosRepository.create(usuarioData);
    return await this.usuariosRepository.save(usuario);
  }

  async eliminar(id: number): Promise<void> {
    await this.usuariosRepository.delete(id);
  }
  async verificarPassword(
    passwordPlana: string,
    hash: string,
  ): Promise<boolean> {
    return await bcrypt.compare(passwordPlana, hash);
  }
}
