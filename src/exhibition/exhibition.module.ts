/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExhibitionEntity } from './exhibition.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ExhibitionEntity])],
})
export class ExhibitionModule {}
