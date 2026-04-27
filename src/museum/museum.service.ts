/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { BusinessError, BusinessLogicException } from '../shared/errors/business-errors';
import { Repository } from 'typeorm';
import { MuseumEntity } from './museum.entity';

export interface MuseumFilters {
    name?: string;
    city?: string;
    foundedBefore?: number;
    page?: number;
    limit?: number;
}

@Injectable()
export class MuseumService {
    constructor(
        @InjectRepository(MuseumEntity)
        private readonly museumRepository: Repository<MuseumEntity>
    ) {}

    async findAll(filters?: MuseumFilters): Promise<{ data: MuseumEntity[]; total: number }> {
        const { name, city, foundedBefore, page = 1, limit = 10 } = filters || {};

        const query = this.museumRepository.createQueryBuilder('museum')
            .leftJoinAndSelect('museum.artworks', 'artwork')
            .leftJoinAndSelect('museum.exhibitions', 'exhibition');

        if (name) {
            query.andWhere('museum.name LIKE :name', { name: `%${name}%` });
        }
        if (city) {
            query.andWhere('museum.city LIKE :city', { city: `%${city}%` });
        }
        if (foundedBefore) {
            query.andWhere('museum.foundedBefore < :foundedBefore', { foundedBefore });
        }

        query.skip((page - 1) * limit).take(limit);

        const [data, total] = await query.getManyAndCount();
        return { data, total };
    }

    async findOne(id: string): Promise<MuseumEntity> {
        const museum = await this.museumRepository.findOne({ where: { id }, relations: ['artworks', 'exhibitions'] });
        if (!museum)
            throw new BusinessLogicException('The museum with the given id was not found', BusinessError.NOT_FOUND);

        return museum;
    }

    async create(museum: MuseumEntity): Promise<MuseumEntity> {
        return await this.museumRepository.save(museum);
    }

    async update(id: string, museum: MuseumEntity): Promise<MuseumEntity> {
        const persistedMuseum = await this.museumRepository.findOne({ where: { id } });
        if (!persistedMuseum)
            throw new BusinessLogicException('The museum with the given id was not found', BusinessError.NOT_FOUND);

        return await this.museumRepository.save({ ...persistedMuseum, ...museum });
    }

    async delete(id: string) {
        const museum = await this.museumRepository.findOne({ where: { id } });
        if (!museum)
            throw new BusinessLogicException('The museum with the given id was not found', BusinessError.NOT_FOUND);

        await this.museumRepository.remove(museum);
    }
}
