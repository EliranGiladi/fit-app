import { BadRequestException, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import { GeminiService } from './gemini.service';

jest.mock('../../agents/gemini/gemini', () => ({
  analyzeMeal: jest.fn(),
}));
import { analyzeMeal } from '../../agents/gemini/gemini';

describe('GeminiService', () => {
  let service: GeminiService;
  let config: { get: jest.Mock };

  beforeEach(async () => {
    (analyzeMeal as jest.Mock).mockReset();
    config = {
      get: jest.fn((key: string) => {
        const values: Record<string, string> = {
          GEMINI_API_KEY: 'test-key',
          GEMINI_MODEL: 'gemini-3.5-flash-lite',
        };
        return values[key];
      }),
    };
    const moduleRef = await Test.createTestingModule({
      providers: [
        GeminiService,
        { provide: ConfigService, useValue: config },
      ],
    }).compile();
    service = moduleRef.get(GeminiService);
  });

  it('reports enabled only when a key is configured', () => {
    expect(service.isEnabled()).toBe(true);
    config.get.mockImplementation(() => undefined);
    expect(service.isEnabled()).toBe(false);
  });

  it('returns sanitized estimated items', async () => {
    (analyzeMeal as jest.Mock).mockResolvedValue({
      items: [
        { name: '  Rice  ', estimated_grams: 150, calories: 195.4, protein: 4, carbs: 42, fat: 0.4 },
        { name: '', calories: 100 },
        { name: 'Egg', calories: 78, protein: 6, carbs: 0.6, fat: 5 },
      ],
      total_calories: 373.4,
      total_protein: 10,
      total_carbs: 42.6,
      total_fat: 5.4,
    });

    await expect(service.estimateMeal('rice and egg')).resolves.toEqual([
      { name: 'Rice', calories: 195 },
      { name: 'Egg', calories: 78 },
    ]);
    expect(analyzeMeal).toHaveBeenCalledWith('rice and egg', {
      apiKey: 'test-key',
      model: 'gemini-3.5-flash-lite',
    });
  });

  it('throws when no valid items are returned', async () => {
    (analyzeMeal as jest.Mock).mockResolvedValue({ items: [], total_calories: 0, total_protein: 0, total_carbs: 0, total_fat: 0 });
    await expect(service.estimateMeal('???')).rejects.toThrow(BadRequestException);
  });

  it('throws when the Gemini key is missing', async () => {
    config.get.mockImplementation(() => undefined);
    await expect(service.estimateMeal('rice')).rejects.toThrow(ServiceUnavailableException);
    expect(analyzeMeal).not.toHaveBeenCalled();
  });

  it('maps provider failures to a safe bad request', async () => {
    (analyzeMeal as jest.Mock).mockRejectedValue(new Error('upstream boom'));
    await expect(service.estimateMeal('rice')).rejects.toThrow(BadRequestException);
  });
});
