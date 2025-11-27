import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlatosService } from './platos.service';
import { PlatosController } from './platos.controller';
import { Platos } from './platos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Platos])],
  controllers: [PlatosController],
  providers: [PlatosService],
})
export class PlatosModule {}