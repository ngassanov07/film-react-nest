import { TskvLogger } from './tskv.logger';

describe('TskvLogger', () => {
  const logger = new TskvLogger();

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('joins level, message and params with tabs', () => {
    expect(logger.formatMessage('log', 'hello', 'AppModule')).toBe(
      'level=log\tmessage=hello\tparams=["AppModule"]',
    );
  });

  it('escapes tabs and newlines inside the message', () => {
    expect(logger.formatMessage('log', 'a\tb\nc')).toContain(
      'message=a\\tb\\nc',
    );
  });

  it('turns object messages into JSON text', () => {
    expect(logger.formatMessage('log', { id: 1 })).toContain(
      'message={"id":1}',
    );
  });

  it('writes warnings to console.warn with level "warn"', () => {
    const spy = jest.spyOn(console, 'warn').mockImplementation(() => undefined);

    logger.warn('careful');

    expect(spy.mock.calls[0][0]).toMatch(/^level=warn\t/);
  });
});
