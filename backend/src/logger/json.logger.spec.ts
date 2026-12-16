import { JsonLogger } from './json.logger';

describe('JsonLogger', () => {
  const logger = new JsonLogger();

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('formats a message as JSON with level, message and params', () => {
    const line = logger.formatMessage('log', 'hello', 'AppModule');

    expect(JSON.parse(line)).toEqual({
      level: 'log',
      message: 'hello',
      optionalParams: ['AppModule'],
    });
  });

  it('writes log messages to console.log', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => undefined);

    logger.log('hello');

    expect(spy).toHaveBeenCalledWith(
      JSON.stringify({ level: 'log', message: 'hello', optionalParams: [] }),
    );
  });

  it('writes errors to console.error with level "error"', () => {
    const spy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);

    logger.error('boom');

    expect(JSON.parse(spy.mock.calls[0][0])).toMatchObject({ level: 'error' });
  });
});
