import {
  users,
  mediaAnalyses,
  userAchievements,
  gameResults,
  type User,
  type UpsertUser,
  type MediaAnalysis,
  type InsertMediaAnalysis,
  type UserAchievement,
  type InsertUserAchievement,
  type GameResult,
  type InsertGameResult,
} from "@shared/schema";
// import { db } from "./db";
// import { eq } from "drizzle-orm";
// import { users } from "../shared/schema";
import type { User } from "../shared/schema";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserProgress(userId: string, pointsEarned: number): Promise<User>;

  // Media analysis operations
  saveMediaAnalysis(analysis: InsertMediaAnalysis): Promise<MediaAnalysis>;
  getMediaAnalysis(id: string): Promise<MediaAnalysis | undefined>;
  getUserMediaAnalyses(userId: string): Promise<MediaAnalysis[]>;
  getSavedMediaAnalyses(userId: string): Promise<MediaAnalysis[]>;
  updateMediaAnalysisSaveStatus(id: string, isSaved: boolean): Promise<void>;

  // Game operations
  saveGameResult(result: InsertGameResult): Promise<GameResult>;
  getUserGameResults(userId: string, limit?: number): Promise<GameResult[]>;
  getUserGameStats(userId: string): Promise<{
    totalGames: number;
    correctAnswers: number;
    accuracy: number;
    totalPoints: number;
  }>;

  // Achievement operations
  saveUserAchievement(achievement: InsertUserAchievement): Promise<UserAchievement>;
  getUserAchievements(userId: string): Promise<UserAchievement[]>;
}

// Mock data for demo mode
const mockMediaAnalyses = [
  {
    id: 'demo-1',
    title: 'Climate Change Report',
    content: 'A comprehensive analysis of climate change impacts...',
    mediaType: 'article' as const,
    sourceUrl: 'https://example.com/climate-report',
    overallScore: 85,
    credibilityScore: 90,
    factualityScore: 88,
    biasScore: 20,
    analysisResult: {
      overallScore: 85,
      credibilityScore: 90,
      factualityScore: 88,
      biasScore: 20,
      summary: 'Well-researched article with credible sources',
      keyFindings: ['Evidence-based analysis', 'Multiple expert sources', 'Minimal bias detected']
    },
    userId: 'demo-user',
    createdAt: new Date('2024-01-15')
  },
  {
    id: 'demo-2',
    title: 'Tech Innovation Video',
    content: 'Latest developments in AI technology...',
    mediaType: 'video' as const,
    sourceUrl: 'https://example.com/tech-video',
    overallScore: 75,
    credibilityScore: 80,
    factualityScore: 85,
    biasScore: 30,
    analysisResult: {
      overallScore: 75,
      credibilityScore: 80,
      factualityScore: 85,
      biasScore: 30,
      summary: 'Informative content with some promotional bias',
      keyFindings: ['Technical accuracy good', 'Some commercial bias present', 'Educational value high']
    },
    userId: 'demo-user',
    createdAt: new Date('2024-01-16')
  }
];

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    if (true) { // Simulate no db connection
      // Demo mode - return mock user
      return {
        id: id,
        email: 'demo@example.com',
        totalPoints: 250,
        currentLevel: 3,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date()
      } as User;
    }
    // const [user] = await db.select().from(users).where(eq(users.id, id));
    // return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    if (true) { // Simulate no db connection
      // Demo mode - return mock user if email matches
      return email === 'demo@example.com' ? {
        id: 'demo-user',
        email: 'demo@example.com',
        totalPoints: 250,
        currentLevel: 3,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date()
      } as User : undefined;
    }
    // const [user] = await db.select().from(users).where(eq(users.email, email));
    // return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    if (true) { // Simulate no db connection
      // Demo mode - return mock user
      return {
        ...userData,
        id: userData.id || 'demo-user',
        totalPoints: userData.totalPoints || 0,
        currentLevel: userData.currentLevel || 1,
        createdAt: new Date(),
        updatedAt: new Date()
      } as User;
    }
    // const [user] = await db
    //   .insert(users)
    //   .values(userData)
    //   .onConflictDoUpdate({
    //     target: users.id,
    //     set: {
    //       ...userData,
    //       updatedAt: new Date(),
    //     },
    //   })
    //   .returning();
    // return user;
  }

  async updateUserProgress(userId: string, pointsEarned: number): Promise<User> {
    if (true) { // Simulate no db connection
      // Demo mode - return mock user
      return {
        id: userId,
        email: 'demo@example.com',
        totalPoints: 250 + pointsEarned,
        currentLevel: 3,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date()
      } as User;
    }
    // const [updatedUser] = await db
    //   .update(users)
    //   .set({
    //     totalPoints: sql`${users.totalPoints} + ${pointsEarned}`,
    //     currentLevel: Math.floor(sql`${users.totalPoints} + ${pointsEarned}` / 500) + 1,
    //     updatedAt: new Date(),
    //   })
    //   .where(eq(users.id, userId))
    //   .returning();

    // return updatedUser;
  }

  // Media analysis operations
  async saveMediaAnalysis(analysis: InsertMediaAnalysis): Promise<MediaAnalysis> {
    if (true) { // Simulate no db connection
      // Demo mode - return mock data
      const mockResult = {
        ...analysis,
        id: `demo-${Date.now()}`,
        createdAt: new Date()
      } as MediaAnalysis;
      return mockResult;
    }
    // const [savedAnalysis] = await db
    //   .insert(mediaAnalyses)
    //   .values(analysis)
    //   .returning();
    // return savedAnalysis;
  }

  async getMediaAnalysis(id: string): Promise<MediaAnalysis | undefined> {
    if (true) { // Simulate no db connection
      // Demo mode - return mock data if ID matches
      return mockMediaAnalyses.find(a => a.id === id);
    }
    // const [analysis] = await db
    //   .select()
    //   .from(mediaAnalyses)
    //   .where(eq(mediaAnalyses.id, id));
    // return analysis;
  }

  async getUserMediaAnalyses(userId: string): Promise<MediaAnalysis[]> {
    if (true) { // Simulate no db connection
      // Demo mode - return mock data
      return mockMediaAnalyses;
    }
    // return db
    //   .select()
    //   .from(mediaAnalyses)
    //   .where(eq(mediaAnalyses.userId, userId))
    //   .orderBy(desc(mediaAnalyses.analysisDate));
  }

  async getSavedMediaAnalyses(userId: string): Promise<MediaAnalysis[]> {
    if (true) { // Simulate no db connection
      // Demo mode - return mock data, assuming all are "saved" for demo
      return mockMediaAnalyses.map(analysis => ({ ...analysis, isSaved: true }));
    }
    // return db
    //   .select()
    //   .from(mediaAnalyses)
    //   .where(
    //     and(
    //       eq(mediaAnalyses.userId, userId),
    //       eq(mediaAnalyses.isSaved, true)
    //     )
    //   )
    //   .orderBy(desc(mediaAnalyses.analysisDate));
  }

  async updateMediaAnalysisSaveStatus(id: string, isSaved: boolean): Promise<void> {
    if (true) { // Simulate no db connection
      // Demo mode - no actual DB to update, just return
      return;
    }
    // await db
    //   .update(mediaAnalyses)
    //   .set({ isSaved })
    //   .where(eq(mediaAnalyses.id, id));
  }

  // Game operations
  async saveGameResult(result: InsertGameResult): Promise<GameResult> {
    if (true) { // Simulate no db connection
      // Demo mode - return mock data
      return {
        ...result,
        id: `demo-game-${Date.now()}`,
        createdAt: new Date()
      } as GameResult;
    }
    // const [savedResult] = await db
    //   .insert(gameResults)
    //   .values(result)
    //   .returning();
    // return savedResult;
  }

  async getUserGameResults(userId: string, limit = 50): Promise<GameResult[]> {
    if (true) { // Simulate no db connection
      // Demo mode - return mock data
      return [
        {
          id: 'demo-game-result-1',
          userId: userId,
          score: 100,
          isCorrect: true,
          pointsEarned: 10,
          completedAt: new Date('2024-01-20'),
          createdAt: new Date('2024-01-20')
        },
        {
          id: 'demo-game-result-2',
          userId: userId,
          score: 80,
          isCorrect: false,
          pointsEarned: 5,
          completedAt: new Date('2024-01-21'),
          createdAt: new Date('2024-01-21')
        }
      ] as GameResult[];
    }
    // return db
    //   .select()
    //   .from(gameResults)
    //   .where(eq(gameResults.userId, userId))
    //   .orderBy(desc(gameResults.completedAt))
    //   .limit(limit);
  }

  async getUserGameStats(userId: string): Promise<{
    totalGames: number;
    correctAnswers: number;
    accuracy: number;
    totalPoints: number;
  }> {
    const results = await this.getUserGameResults(userId);

    const totalGames = results.length;
    const correctAnswers = results.filter(r => r.isCorrect).length;
    const accuracy = totalGames > 0 ? (correctAnswers / totalGames) * 100 : 0;
    const totalPoints = results.reduce((sum, r) => sum + (r.pointsEarned || 0), 0);

    return {
      totalGames,
      correctAnswers,
      accuracy,
      totalPoints,
    };
  }

  // Achievement operations
  async saveUserAchievement(achievement: InsertUserAchievement): Promise<UserAchievement> {
    if (true) { // Simulate no db connection
      // Demo mode - return mock achievement
      return {
        ...achievement,
        id: `demo-achievement-${Date.now()}`,
        createdAt: new Date()
      } as UserAchievement;
    }
    // const [savedAchievement] = await db
    //   .insert(userAchievements)
    //   .values(achievement)
    //   .returning();
    // return savedAchievement;
  }

  async getUserAchievements(userId: string): Promise<UserAchievement[]> {
    if (true) { // Simulate no db connection
      // Demo mode - return mock achievements
      return [
        {
          id: 'demo-achievement-1',
          userId,
          achievementType: 'analysis_milestone',
          title: 'First Analysis',
          description: 'Completed your first media analysis',
          pointsAwarded: 50,
          createdAt: new Date('2024-01-10')
        }
      ] as UserAchievement[];
    }
    // return db
    //   .select()
    //   .from(userAchievements)
    //   .where(eq(userAchievements.userId, userId))
    //   .orderBy(desc(userAchievements.unlockedAt));
  }
}

export const storage = new DatabaseStorage();