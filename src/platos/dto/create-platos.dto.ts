import { IsString } from 'class-validator';

export class CreatePlatosDto {
    
    @IsString()
    nombre: string;
  
    @IsString()
    descripcion: string;
  
    @IsString()
    categoria: string;
  
   
  
    @IsString()
    disponible: string;
  
    @IsString()
    tiempo_preparacion: string;
  
  
    
    @IsString()
    vegetariano: string;
  
    @IsString()
    picante: string;
  
}
