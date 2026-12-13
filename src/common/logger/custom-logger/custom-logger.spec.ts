import { CustomLogger } from './custom-logger';

describe('CustomLogger', () => {
  it('should be defined', () => {
    expect(new CustomLogger()).toBeDefined();
  });

  it('should log the stack when an Error is passed', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation();
    const error = new Error('test error');

    new CustomLogger('Test').error(error);

    expect(consoleError).toHaveBeenCalledWith(error.stack);
    consoleError.mockRestore();
  });
});
