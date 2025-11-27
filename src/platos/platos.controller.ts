import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { PlatosService } from './platos.service';
import { CreatePlatosDto } from './dto/create-platos.dto';
import { UpdatePlatosDto } from './dto/update-platos.dto';

@Controller('platos')
export class PlatosController {
  constructor(private readonly platosService: PlatosService) {}

  @Post()
  create(@Body() createPlatosDto: CreatePlatosDto) {
    return this.platosService.create(createPlatosDto);
  }

  @Get()
  findAll() {
    return this.platosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.platosService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updatePlatosDto: UpdatePlatosDto) {
    return this.platosService.update(id, updatePlatosDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.platosService.remove(id);
  }
}