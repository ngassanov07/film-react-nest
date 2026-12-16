import { Test } from '@nestjs/testing';
import { FilmsController } from './films.controller';
import { FilmsService } from './films.service';
import { FilmsListResponseDto, ScheduleResponseDto } from './dto/films.dto';
jest.mock('../repository/films.repository', () => ({
  FilmsRepository: class {},
}));

describe('FilmsController', () => {
  let controller: FilmsController;

  const films: FilmsListResponseDto = {
    total: 1,
    items: [
      {
        id: 'film-1',
        rating: 8,
        director: 'Director',
        tags: ['Drama'],
        title: 'Title',
        about: 'About',
        description: 'Description',
        image: '/image.jpg',
        cover: '/cover.jpg',
      },
    ],
  };

  const schedule: ScheduleResponseDto = {
    total: 1,
    items: [
      {
        id: 'session-1',
        daytime: '2024-06-28T10:00:00+03:00',
        hall: 1,
        rows: 5,
        seats: 10,
        price: 350,
        taken: [],
      },
    ],
  };

  const filmsService = {
    findAll: jest.fn().mockResolvedValue(films),
    findSchedule: jest.fn().mockResolvedValue(schedule),
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [FilmsController],
      providers: [{ provide: FilmsService, useValue: filmsService }],
    }).compile();

    controller = module.get(FilmsController);
  });

  it('returns the list of films from the service', async () => {
    await expect(controller.findAll()).resolves.toEqual(films);
    expect(filmsService.findAll).toHaveBeenCalled();
  });

  it('returns the schedule for the requested film id', async () => {
    await expect(controller.findSchedule('film-1')).resolves.toEqual(schedule);
    expect(filmsService.findSchedule).toHaveBeenCalledWith('film-1');
  });
});
