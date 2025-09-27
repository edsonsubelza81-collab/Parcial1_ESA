import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriasModule } from './categorias/categorias.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductosModule } from './productos/productos.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      
      // *** ESTA ES LA LÍNEA CORREGIDA ***
      // Se corrige el patrón de glob (archivos) para que funcione correctamente.
      entities: [__dirname + '/**/*.entity.{ts,js}'], 
      
      synchronize: true,
      autoLoadEntities: true,
    }),
    CategoriasModule, 
    ProductosModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}