/* eslint-disable prettier/prettier */
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TypeOrmTestingConfig } from '../shared/testing-utils/typeorm-testing-config';
import { MuseumEntity } from './museum.entity';
import { MuseumService } from './museum.service';
import { faker } from '@faker-js/faker';

describe('MuseumService - Filters and Pagination', () => {
  let service: MuseumService;
  let repository: Repository<MuseumEntity>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [...TypeOrmTestingConfig()],
      providers: [MuseumService],
    }).compile();

    service = module.get<MuseumService>(MuseumService);
    repository = module.get<Repository<MuseumEntity>>(getRepositoryToken(MuseumEntity));
    await seedDatabase();
  });

  const seedDatabase = async () => {
    await repository.clear();

    // 6 museums with known name prefix "Museo" in city "Bogotá"
    for (let i = 0; i < 6; i++) {
      await repository.save({
        name: `Museo Test ${i}`,
        description: faker.lorem.sentence(),
        address: faker.location.secondaryAddress(),
        city: 'Bogotá',
        image: faker.image.url(),
        foundedBefore: 1900 + i * 10,
      });
    }

    // 4 museums with different name and city, foundedBefore > 1960
    for (let i = 0; i < 4; i++) {
      await repository.save({
        name: `Gallery ${i}`,
        description: faker.lorem.sentence(),
        address: faker.location.secondaryAddress(),
        city: 'Medellín',
        image: faker.image.url(),
        foundedBefore: 1970 + i * 5,
      });
    }
  };

  it('findAll without params returns page 1 with limit 10 and total 10', async () => {
    const result = await service.findAll();
    expect(result.data.length).toBe(10);
    expect(result.total).toBe(10);
  });

  it('findAll with page=2 limit=4 returns second block of 4 and total 10', async () => {
    const result = await service.findAll({ page: 2, limit: 4 });
    expect(result.data.length).toBe(4);
    expect(result.total).toBe(10);
  });

  it('findAll with page=1 limit=5 returns exactly 5 records', async () => {
    const result = await service.findAll({ page: 1, limit: 5 });
    expect(result.data.length).toBe(5);
    expect(result.total).toBe(10);
  });

  it('findAll filters by partial name (LIKE)', async () => {
    const result = await service.findAll({ name: 'Museo' });
    expect(result.total).toBe(6);
    result.data.forEach(m => expect(m.name).toContain('Museo'));
  });

  it('findAll filters by partial city (LIKE)', async () => {
    const result = await service.findAll({ city: 'Medel' });
    expect(result.total).toBe(4);
    result.data.forEach(m => expect(m.city).toContain('Medel'));
  });

  it('findAll filters by foundedBefore', async () => {
    // Museums with foundedBefore < 1950 are: 1900,1910,1920,1930,1940 = 5
    const result = await service.findAll({ foundedBefore: 1950 });
    expect(result.total).toBe(5);
    result.data.forEach(m => expect(m.foundedBefore).toBeLessThan(1950));
  });

  it('findAll combines name filter and pagination', async () => {
    const result = await service.findAll({ name: 'Museo', page: 1, limit: 3 });
    expect(result.data.length).toBe(3);
    expect(result.total).toBe(6);
    result.data.forEach(m => expect(m.name).toContain('Museo'));
  });

  it('findAll combines name and city filters', async () => {
    const result = await service.findAll({ name: 'Museo', city: 'Bogotá' });
    expect(result.total).toBe(6);
    result.data.forEach(m => {
      expect(m.name).toContain('Museo');
      expect(m.city).toBe('Bogotá');
    });
  });

  it('total reflects unpaginated count, not only the current page size', async () => {
    const result = await service.findAll({ page: 1, limit: 2 });
    expect(result.data.length).toBe(2);
    expect(result.total).toBe(10);
    expect(result.total).toBeGreaterThan(result.data.length);
  });
});
