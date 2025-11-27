import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdatePlatosDto {
 
  @IsNumber()
    codigo: number;

  @IsString()
    nombre: string;
  
    @IsString()
    descripcion: string;
  
    @IsString()
    categoria: string;
  
    @IsNumber()
    precio: number;
  
    @IsString()
    disponible: string;
  
    @IsString()
    tiempo_preparacion: string;
  
    @IsNumber()
    calorias: number;
  
    
    @IsString()
    vegetariano: string;
  
    @IsString()
    picante: string;
}