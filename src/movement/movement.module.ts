/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MovementEntity } from './movement.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MovementEntity])],
})
export class MovementModule {}
