import { Test } from '@nestjs/testing';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { CreateOrderDto, OrderResponseDto } from './dto/order.dto';
jest.mock('../repository/films.repository', () => ({
  FilmsRepository: class {},
}));

describe('OrderController', () => {
  let controller: OrderController;

  const ticket = {
    film: 'film-1',
    session: 'session-1',
    daytime: '2024-06-28T10:00:00+03:00',
    row: 1,
    seat: 2,
    price: 350,
  };

  const dto: CreateOrderDto = {
    email: 'test@test.ru',
    phone: '+70000000000',
    tickets: [ticket],
  };

  const response: OrderResponseDto = {
    total: 1,
    items: [{ ...ticket, id: 'ticket-1' }],
  };

  const orderService = {
    create: jest.fn().mockResolvedValue(response),
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [OrderController],
      providers: [{ provide: OrderService, useValue: orderService }],
    }).compile();

    controller = module.get(OrderController);
  });

  it('creates an order through the service and returns the tickets', async () => {
    await expect(controller.create(dto)).resolves.toEqual(response);
    expect(orderService.create).toHaveBeenCalledWith(dto);
  });
});
