import { Send, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect } from "react";

export interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  isLoading?: boolean;
}

export default function PromptInput({ onSubmit, isLoading }: PromptInputProps) {
  const [value, setValue] = useState("");
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isLoading) {
      setElapsedTime(0);
      interval = setInterval(() => {
        setElapsedTime(prev => prev + 0.1);
      }, 100);
    } else {
      setElapsedTime(0);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isLoading]);

  const handleSubmit = () => {
    if (value.trim() && !isLoading) {
      onSubmit(value);
      setValue("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="space-y-4">
      <Textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Опишите вашу правовую ситуацию или задайте вопрос..."
        className="min-h-32 resize-none text-lg"
        disabled={isLoading}
        data-testid="input-prompt"
      />
      
      <div className="flex items-center justify-between">
        {isLoading ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground animate-pulse">
            <Timer className="h-4 w-4" />
            <span>{elapsedTime.toFixed(1)}с</span>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            {value.length} символов
          </p>
        )}
        
        <Button
          onClick={handleSubmit}
          disabled={!value.trim() || isLoading}
          size="lg"
          data-testid="button-submit"
        >
          {isLoading ? (
            <>Обработка...</>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              Отправить
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
