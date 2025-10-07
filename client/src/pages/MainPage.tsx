import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import Header from "@/components/Header";
import ModeSelector, { type LegalMode } from "@/components/ModeSelector";
import PromptInput from "@/components/PromptInput";
import ResponseDisplay from "@/components/ResponseDisplay";
import LoadingAnimation from "@/components/LoadingAnimation";
import type { AIRequest, AIResponse, Feedback } from "@shared/schema";
import { AlertTriangle, Copyright } from "lucide-react";

export default function MainPage() {
  const [selectedMode, setSelectedMode] = useState<LegalMode>("topic");
  const [response, setResponse] = useState("");
  const [isError, setIsError] = useState(false);
  const [lastPrompt, setLastPrompt] = useState("");

  const mutation = useMutation({
    mutationFn: async (data: AIRequest) => {
      const res = await apiRequest("POST", "/api/chat", data);
      return await res.json() as AIResponse;
    },
    onSuccess: (data) => {
      setResponse(data.response);
      setIsError(false);
    },
    onError: (error: Error) => {
      setResponse(error.message || "Произошла ошибка при обработке запроса");
      setIsError(true);
    },
  });

  const handleSubmit = async (prompt: string) => {
    setLastPrompt(prompt);
    mutation.mutate({
      prompt,
      mode: selectedMode,
    });
  };

  const handleFeedback = async (rating: "helpful" | "not_helpful") => {
    try {
      const feedbackData: Feedback = {
        prompt: lastPrompt,
        response,
        mode: selectedMode,
        rating,
      };
      
      await apiRequest("POST", "/api/feedback", feedbackData);
    } catch (error) {
      console.error("Failed to send feedback:", error);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="container mx-auto max-w-5xl px-6 py-12 flex-1">
        <div className="space-y-8">
          <div className="space-y-3 text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              С чего начнем?
            </h2>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <AlertTriangle className="h-4 w-4" />
                <span>Время ответа сейчас увеличено, приложение работает в тестовом режиме</span>
              </div>
              <ModeSelector
                selectedMode={selectedMode}
                onModeChange={setSelectedMode}
              />
            </div>

            <PromptInput
              onSubmit={handleSubmit}
              isLoading={mutation.isPending}
            />

            {mutation.isPending && <LoadingAnimation />}

            {!mutation.isPending && (
              <ResponseDisplay
                response={response}
                isError={isError}
                onFeedback={handleFeedback}
              />
            )}
          </div>
        </div>
      </main>

      <footer className="container mx-auto max-w-5xl px-6 py-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground/60">
          <div className="flex items-center gap-1">
            <Copyright className="h-3 w-3" />
            <span>Минченко Марк</span>
          </div>
          <div>
            <span>v1.0.5 alpha</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
