import { analyticsEventRepository } from "../repositories/AnalyticsEvent.repository";
import { RecordEventInput } from "../validators/analytics.validator";

export class AnalyticsService {
  async recordEvent(data: RecordEventInput) {
    return analyticsEventRepository.record(data);
  }

  async getSummary(days = 30) {
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    return analyticsEventRepository.getSummary(since);
  }
}

export const analyticsService = new AnalyticsService();
