import { Transform } from "class-transformer";
import { IsNotEmpty, IsString, Max, MaxLength } from "class-validator";

export class CreateCategoriaDto {
  @IsNotEmpty({ message: 'La descripcion no debe ir vacia' })
  @IsString({ message: 'La descripcion debe ser un texto' })
  @MaxLength(100, { message: 'La descripcion debe tener maximo 100 caracteres' })
  @Transform(({ value }) => value.trim())
  readonly descripcion: string;
}
