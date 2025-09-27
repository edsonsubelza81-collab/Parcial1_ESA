import { Transform } from 'class-transformer';
import {
  IsDateString,
  IsDefined,
  IsNotEmpty,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateProductoDto {
  @IsNotEmpty({ message: 'El id de la categoria no debe ir vacio' })
  @IsString({ message: 'El id de la categoria debe ser un texto' })
  @MaxLength(100, {
    message: 'El id de la categoria debe tener maximo 100 caracteres',
  })
  @Transform(({ value }) => value.trim())
  readonly idCategoria: number;

  @IsNotEmpty({ message: 'El codigo no debe ir vacio' })
  @IsString({ message: 'El codigo debe ser un texto' })
  @MaxLength(100, { message: 'El codigo debe tener maximo 100 caracteres' })
  @Transform(({ value }) => value.trim())
  readonly codigo: string;

  @IsNotEmpty({ message: 'La descripcion no debe ir vacia' })
  @IsString({ message: 'La descripcion debe ser un texto' })
  @MaxLength(255, {
    message: 'La descripcion debe tener maximo 255 caracteres',
  })
  @Transform(({ value }) => value.trim())
  readonly descripcion: string;

  @IsDefined({ message: 'La fecha de vencimiento no debe ir vacia' })
  @IsDateString(
    {},
    { message: 'La fecha de vencimiento debe ser una fecha valida' },
  )
  readonly fechaVencimiento: Date;
}
