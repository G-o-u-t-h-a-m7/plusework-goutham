import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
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
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">AI Assistant</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <form onSubmit={handleSend} className="flex gap-2">
          <Input
            type="text"
            placeholder="Ask anything"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            maxLength={1000}
            aria-label="AI question"
          />
          <Button type="submit" disabled={isSending}>
            {isSending ? "Sending..." : "Send"}
          </Button>
        </form>
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
        {reply && (
          <div className="rounded-lg border p-3 text-sm whitespace-pre-wrap">
            {reply}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AiChat;
