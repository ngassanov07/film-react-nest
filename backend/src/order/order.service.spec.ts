import { BadRequestException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/order.dto';
import { FilmDto } from '../films/dto/films.dto';
import { FilmsRepository } from '../repository/films.repository';

jest.mock('../repository/films.repository', () => ({
  FilmsRepository: class {},
}));

describe('OrderService contact validation', () => {
  let repository: FilmsRepository;
  let service: OrderService;

  const film: FilmDto = {
    id: 'film-1',
    rating: 8,
    director: 'Director',
    tags: ['Drama'],
    title: 'Title',
    about: 'About',
    description: 'Description',
    image: '/image.jpg',
    cover: '/cover.jpg',
    schedule: [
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

  const order = (contacts: Partial<CreateOrderDto>): CreateOrderDto => ({
    email: 'test@test.ru',
    phone: '+7 (000) 000-00-00',
    tickets: [
      {
        film: 'film-1',
        session: 'session-1',
        daytime: '2024-06-28T10:00:00+03:00',
        row: 1,
        seat: 2,
        price: 350,
      },
    ],
    ...contacts,
  });

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        OrderService,
        {
          provide: FilmsRepository,
          useValue: {
            findById: jest.fn().mockResolvedValue(film),
            takeSeats: jest.fn().mockResolvedValue(true),
          },
        },
      ],
    }).compile();

    service = module.get(OrderService);
    repository = module.get(FilmsRepository);
  });

  it.each(['', 'not-an-email', 'a@b', 'user @mail.ru'])(
    'rejects the invalid email "%s"',
    async (email) => {
      await expect(service.create(order({ email }))).rejects.toThrow(
        new BadRequestException('Email is invalid'),
      );
      expect(repository.takeSeats).not.toHaveBeenCalled();
    },
  );

  it.each(['', 'abc', '123', '+7 (000) 000-00-0x'])(
    'rejects the invalid phone "%s"',
    async (phone) => {
      await expect(service.create(order({ phone }))).rejects.toThrow(
        new BadRequestException('Phone is invalid'),
      );
      expect(repository.takeSeats).not.toHaveBeenCalled();
    },
  );

  it('accepts valid contacts and books the seat', async () => {
    const result = await service.create(order({}));

    expect(result.total).toBe(1);
    expect(repository.takeSeats).toHaveBeenCalledWith('film-1', 'session-1', [
      '1:2',
    ]);
  });
});
