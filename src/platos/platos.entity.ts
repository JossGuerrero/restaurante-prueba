import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('platos')
export class Platos {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  codigo: number;

  @Column()
  nombre: string;

 

  @Column()
  descripcion: string;

  @Column()
  categoria: string;

  @Column()
  precio: number;

  @Column()
  disponible: string;

  @Column()
  tiempo_preparacion: string;

  @Column()
  calorias: number;

  
  @Column()
  vegetariano: string;

  @Column()
  picante: string;

}
