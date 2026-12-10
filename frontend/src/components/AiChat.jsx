import { useState } from "react";
import { Bot, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { askAi } from "../services/StudentApi";

const AiChat = () => {
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!question.trim()) {
      setError("Please enter a question");
      return;
    }

    setError("");
    setIsSending(true);
    try {
      const data = await askAi(question.trim());
      setReply(data.ans || "");
    } catch (err) {
      setError(err.message || "Error fetching AI response");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 max-w-2xl">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        AI Assistant
      </h1>

      <Card className="border-slate-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium flex items-center gap-2">
            <Bot className="h-4 w-4 text-slate-600" />
            <span>Ask a Question</span>
          </CardTitle>
          <CardDescription className="text-xs">
            Powered by Gemini. Limited to 5 requests per minute.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <form onSubmit={handleSend} className="flex gap-2">
            <Input
              type="text"
              placeholder="Ask anything..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              maxLength={1000}
              aria-label="AI question"
            />
            <Button type="submit" disabled={isSending} className="gap-1.5 shrink-0">
              <Send className="h-3.5 w-3.5" />
              <span>{isSending ? "Sending..." : "Send"}</span>
            </Button>
          </form>
          {error && (
            <div
              role="alert"
              className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
            >
              {error}
            </div>
          )}
          {reply && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
              {reply}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AiChat;
