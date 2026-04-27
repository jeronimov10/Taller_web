/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ArtistEntity } from './artist/artist.entity';
import { ArtistModule } from './artist/artist.module';
import { ArtworkEntity } from './artwork/artwork.entity';
import { ArtworkModule } from './artwork/artwork.module';
import { ExhibitionEntity } from './exhibition/exhibition.entity';
import { ExhibitionModule } from './exhibition/exhibition.module';
import { ImageEntity } from './image/image.entity';
import { ImageModule } from './image/image.module';
import { MovementEntity } from './movement/movement.entity';
import { MovementModule } from './movement/movement.module';
import { MuseumEntity } from './museum/museum.entity';
import { MuseumModule } from './museum/museum.module';
import { MuseumArtworkModule } from './museum-artwork/museum-artwork.module';
import { SponsorEntity } from './sponsor/sponsor.entity';
import { SponsorModule } from './sponsor/sponsor.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'museum.db',
      entities: [
        ArtistEntity,
        ArtworkEntity,
        ExhibitionEntity,
        ImageEntity,
        MovementEntity,
        MuseumEntity,
        SponsorEntity,
      ],
      synchronize: true,
    }),
    ArtistModule,
    ArtworkModule,
    ExhibitionModule,
    ImageModule,
    MovementModule,
    SponsorModule,
    MuseumModule,
    MuseumArtworkModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
