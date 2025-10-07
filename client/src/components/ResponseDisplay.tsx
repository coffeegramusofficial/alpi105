import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, Copy, ThumbsUp, ThumbsDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export interface ResponseDisplayProps {
  response: string;
  isError?: boolean;
  onFeedback?: (rating: "helpful" | "not_helpful") => void;
}

function parseMarkdown(text: string) {
  let html = text;
  
  // Заголовки (синие)
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold mt-4 mb-2 text-blue-600 dark:text-blue-400">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-6 mb-3 text-blue-600 dark:text-blue-400">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-6 mb-4 text-blue-600 dark:text-blue-400">$1</h1>');
  
  // Жирный текст (индиго - сине-фиолетовый)
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-indigo-700 dark:text-indigo-400">$1</strong>');
  
  // Курсив
  html = html.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
  
  // Списки (упрощенная версия)
  html = html.replace(/^- (.*$)/gim, '<li class="ml-4">• $1</li>');
  
  return html;
}

export default function ResponseDisplay({ response, isError, onFeedback }: ResponseDisplayProps) {
  const { toast } = useToast();
  const [feedbackGiven, setFeedbackGiven] = useState<"helpful" | "not_helpful" | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(response);
    toast({
      title: "Скопировано",
      description: "Ответ скопирован в буфер обмена",
    });
  };

  const handleFeedback = (rating: "helpful" | "not_helpful") => {
    setFeedbackGiven(rating);
    onFeedback?.(rating);
    toast({
      title: "Спасибо за отзыв!",
      description: "Ваша оценка помогает нам улучшать сервис",
    });
  };

  if (!response) return null;

  return (
    <Card className="animate-in fade-in slide-in-from-top-4 duration-300 bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-700/50">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <div className="flex items-center gap-2">
          {isError ? (
            <AlertCircle className="h-5 w-5 text-destructive" />
          ) : (
            <CheckCircle2 className="h-5 w-5 text-chart-2" />
          )}
          <h3 className="font-semibold">
            {isError ? "Ошибка" : "Ответ"}
          </h3>
        </div>
        
        {!isError && (
          <Button
            size="icon"
            variant="ghost"
            onClick={handleCopy}
            data-testid="button-copy"
          >
            <Copy className="h-4 w-4" />
          </Button>
        )}
      </CardHeader>
      
      <CardContent>
        <div 
          className={`prose prose-sm max-w-none leading-relaxed ${
            isError ? "text-destructive" : ""
          }`}
          data-testid="text-response"
          dangerouslySetInnerHTML={{ 
            __html: parseMarkdown(response).split('\n').map(line => 
              line.trim() ? line : '<br/>'
            ).join('\n')
          }}
        />
        
        {!isError && onFeedback && (
          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700/50">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Был ли полезен ответ?</span>
              <div className="flex gap-1">
                <Button
                  size="sm"
                  variant={feedbackGiven === "helpful" ? "default" : "outline"}
                  onClick={() => handleFeedback("helpful")}
                  disabled={feedbackGiven !== null}
                  className="h-8 px-3"
                >
                  <ThumbsUp className="h-3.5 w-3.5" />
                </Button>
                <Button
                  size="sm"
                  variant={feedbackGiven === "not_helpful" ? "default" : "outline"}
                  onClick={() => handleFeedback("not_helpful")}
                  disabled={feedbackGiven !== null}
                  className="h-8 px-3"
                >
                  <ThumbsDown className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
