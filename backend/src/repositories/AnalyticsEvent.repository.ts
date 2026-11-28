import { BaseRepository } from "./BaseRepository";
import { AnalyticsEvent, IAnalyticsEvent, AnalyticsEventType } from "../models/AnalyticsEvent.model";

export interface AnalyticsSummary {
  totalVisitors: number;
  totalPageViews: number;
  totalResumeDownloads: number;
  topCountries: { country: string; count: number }[];
  topDevices: { device: string; count: number }[];
  topProjects: { path: string; count: number }[];
}

export class AnalyticsEventRepository extends BaseRepository<IAnalyticsEvent> {
  constructor() {
    super(AnalyticsEvent);
  }

  async record(event: {
    type: AnalyticsEventType;
    path: string;
    visitorId: string;
    sessionId: string;
    country?: string;
    device?: string;
    browser?: string;
    os?: string;
    referrer?: string;
    metadata?: Record<string, unknown>;
  }) {
    return this.model.create(event);
  }

  async getSummary(since: Date): Promise<AnalyticsSummary> {
    const baseFilter = { createdAt: { $gte: since } };

    const [totalVisitors, totalPageViews, totalResumeDownloads, topCountries, topDevices, topProjects] =
      await Promise.all([
        this.model.distinct("visitorId", baseFilter).then((arr) => arr.length),
        this.model.countDocuments({ ...baseFilter, type: "page_view" }),
        this.model.countDocuments({ ...baseFilter, type: "resume_download" }),
        this.model.aggregate([
          { $match: { ...baseFilter, country: { $ne: "" } } },
          { $group: { _id: "$country", count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 10 },
          { $project: { _id: 0, country: "$_id", count: 1 } },
        ]),
        this.model.aggregate([
          { $match: { ...baseFilter, device: { $ne: "" } } },
          { $group: { _id: "$device", count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $project: { _id: 0, device: "$_id", count: 1 } },
        ]),
        this.model.aggregate([
          { $match: { ...baseFilter, type: "project_click" } },
          { $group: { _id: "$path", count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 10 },
          { $project: { _id: 0, path: "$_id", count: 1 } },
        ]),
      ]);

    return { totalVisitors, totalPageViews, totalResumeDownloads, topCountries, topDevices, topProjects };
  }
}

export const analyticsEventRepository = new AnalyticsEventRepository();
