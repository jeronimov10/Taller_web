/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query, UseInterceptors } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { BusinessErrorsInterceptor } from '../shared/interceptors/business-errors.interceptor';
import { MuseumDto, MuseumFilterDto } from './museum.dto';
import { MuseumEntity } from './museum.entity';
import { MuseumService } from './museum.service';

@Controller('museums')
@UseInterceptors(BusinessErrorsInterceptor)
export class MuseumController {
    constructor(private readonly museumService: MuseumService) {}

    @Get()
    async findAll(@Query() filters: MuseumFilterDto) {
        return this.museumService.findAll(filters);
    }

    @Get(':museumId')
    async findOne(@Param('museumId') museumId: string) {
        return plainToInstance(MuseumEntity, await this.museumService.findOne(museumId));
    }

    @Post()
    async create(@Body() museumDto: MuseumDto) {
        const museum = plainToInstance(MuseumEntity, museumDto);
        return plainToInstance(MuseumEntity, await this.museumService.create(museum));
    }

    @Put(':museumId')
    async update(@Param('museumId') museumId: string, @Body() museumDto: MuseumDto) {
        const museum = plainToInstance(MuseumEntity, museumDto);
        return plainToInstance(MuseumEntity, await this.museumService.update(museumId, museum));
    }

    @Delete(':museumId')
    @HttpCode(204)
    async delete(@Param('museumId') museumId: string) {
        await this.museumService.delete(museumId);
    }
}
