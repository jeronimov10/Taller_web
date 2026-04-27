/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SponsorEntity } from './sponsor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SponsorEntity])],
})
export class SponsorModule {}
