/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, UseInterceptors } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { ArtworkDto } from '../artwork/artwork.dto';
import { ArtworkEntity } from '../artwork/artwork.entity';
import { BusinessErrorsInterceptor } from '../shared/interceptors/business-errors.interceptor';
import { MuseumEntity } from '../museum/museum.entity';
import { MuseumArtworkService } from './museum-artwork.service';

@Controller('museums')
@UseInterceptors(BusinessErrorsInterceptor)
export class MuseumArtworkController {
    constructor(private readonly museumArtworkService: MuseumArtworkService) {}

    @Post(':museumId/artworks/:artworkId')
    async addArtworkMuseum(
        @Param('museumId') museumId: string,
        @Param('artworkId') artworkId: string,
    ) {
        return plainToInstance(MuseumEntity, await this.museumArtworkService.addArtworkMuseum(museumId, artworkId));
    }

    @Get(':museumId/artworks')
    async findArtworksByMuseumId(@Param('museumId') museumId: string) {
        return plainToInstance(ArtworkEntity, await this.museumArtworkService.findArtworksByMuseumId(museumId));
    }

    @Get(':museumId/artworks/:artworkId')
    async findArtworkByMuseumIdArtworkId(
        @Param('museumId') museumId: string,
        @Param('artworkId') artworkId: string,
    ) {
        return plainToInstance(ArtworkEntity, await this.museumArtworkService.findArtworkByMuseumIdArtworkId(museumId, artworkId));
    }

    @Put(':museumId/artworks')
    async associateArtworksMuseum(
        @Param('museumId') museumId: string,
        @Body() artworksDto: ArtworkDto[],
    ) {
        const artworks = plainToInstance(ArtworkEntity, artworksDto);
        return plainToInstance(MuseumEntity, await this.museumArtworkService.associateArtworksMuseum(museumId, artworks));
    }

    @Delete(':museumId/artworks/:artworkId')
    @HttpCode(204)
    async deleteArtworkMuseum(
        @Param('museumId') museumId: string,
        @Param('artworkId') artworkId: string,
    ) {
        await this.museumArtworkService.deleteArtworkMuseum(museumId, artworkId);
    }
}
