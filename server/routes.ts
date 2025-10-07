import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { aiRequestSchema, feedbackSchema, type AIResponse } from "@shared/schema";
import { processLegalQuery } from "./openai";
import { saveFeedback } from "./feedback";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/chat", async (req, res) => {
    try {
      const validation = aiRequestSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          error: "Некорректный запрос", 
          details: validation.error.errors 
        });
      }

      const { prompt, mode } = validation.data;
      
      const response = await processLegalQuery(prompt, mode);
      
      const result: AIResponse = { response };
      res.json(result);
    } catch (error) {
      console.error("Error processing chat request:", error);
      const message = error instanceof Error ? error.message : "Внутренняя ошибка сервера";
      res.status(500).json({ 
        error: message
      });
    }
  });

  app.post("/api/feedback", async (req, res) => {
    try {
      const validation = feedbackSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          error: "Некорректный запрос", 
          details: validation.error.errors 
        });
      }

      const { prompt, response, mode, rating } = validation.data;
      
      await saveFeedback({
        timestamp: new Date().toISOString(),
        prompt,
        response,
        mode,
        rating,
      });
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error saving feedback:", error);
      const message = error instanceof Error ? error.message : "Внутренняя ошибка сервера";
      res.status(500).json({ 
        error: message
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
