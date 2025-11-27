import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Platos } from './platos.entity';
import { CreatePlatosDto } from './dto/create-platos.dto';
import { UpdatePlatosDto } from './dto/update-platos.dto';

@Injectable()
export class PlatosService {
  constructor(
    @InjectRepository(Platos)
    private readonly platosRepository: Repository<Platos>,
  ) {}

  create(createPlatosDto: CreatePlatosDto) {
    const platos = this.platosRepository.create(createPlatosDto);
    return this.platosRepository.save(platos);
  }

  findAll() {
    return this.platosRepository.find();
  }

  findOne(id: string) {
    return this.platosRepository.findOne({ where: { id } });
  }

  async update(id: string, updatePlatosDto: UpdatePlatosDto) {
    const platos = await this.platosRepository.findOne({ where: { id } });
    if (!platos) return null;
    Object.assign(platos, updatePlatosDto);
    return this.platosRepository.save(platos);
  }

  async remove(id: string) {
    const platos = await this.platosRepository.findOne({ where: { id } });
    if (!platos) return null;
    return this.platosRepository.remove(platos);
  }
}
