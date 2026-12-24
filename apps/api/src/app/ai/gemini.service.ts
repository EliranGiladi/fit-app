import { BadRequestException, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { analyzeMeal, type GeminiMealAnalysis } from '../../agents/gemini/gemini';

export interface EstimatedMealItem {
  name: string;
  calories: number;
}

const MAX_ITEMS = 20;
const MAX_NAME_LENGTH = 120;
const MAX_CALORIES = 10000;

@Injectable()
export class GeminiService {
  private readonly logger = new Logger(GeminiService.name);

  isEnabled(): boolean {
    return Boolean(process.env.GEMINI_API_KEY);
  }

  async estimateMeal(description: string): Promise<EstimatedMealItem[]> {
    if (!this.isEnabled()) {
      throw new ServiceUnavailableException('AI meal estimation is not configured');
    }

    let analysis: GeminiMealAnalysis;
    try {
      analysis = await analyzeMeal(description);
    } catch (error) {
      this.logger.warn(`Gemini meal estimation failed: ${error instanceof Error ? error.message : String(error)}`);
      throw new BadRequestException('Could not estimate calories for this meal');
    }

    const items = Array.isArray(analysis?.items) ? analysis.items : [];
    const valid = items
      .map((item) => {
        const name = typeof item?.name === 'string' ? item.name.trim().slice(0, MAX_NAME_LENGTH) : '';
        const caloriesRaw = typeof item?.calories === 'number' ? item.calories : Number(item?.calories);
        const calories = Number.isFinite(caloriesRaw) ? Math.round(caloriesRaw) : NaN;
        return { name, calories };
      })
      .filter((item) => item.name.length > 0 && item.calories >= 0 && item.calories <= MAX_CALORIES)
      .slice(0, MAX_ITEMS);

    if (valid.length === 0) {
      throw new BadRequestException('Could not estimate calories for this meal');
    }

    return valid;
  }
}
