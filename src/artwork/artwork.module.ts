/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ArtworkEntity } from './artwork.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ArtworkEntity])],
})
export class ArtworkModule {}
