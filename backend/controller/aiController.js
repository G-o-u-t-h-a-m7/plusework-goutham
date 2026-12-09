import getGeminiClient from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

const MAX_QUESTION_LENGTH = 1000;
const MAX_OUTPUT_TOKENS = 512;

const askGemini = async (req, res, next) => {
  try {
    const { question } = req.body ?? {};
    if (!question || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({ success: false, message: "Enter the question" });
    }

    const trimmedQuestion = question.trim();
    if (trimmedQuestion.length > MAX_QUESTION_LENGTH) {
      return res.status(400).json({
        success: false,
        message: `Question must be ${MAX_QUESTION_LENGTH} characters or fewer`,
      });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        success: false,
        message: "AI service is not configured",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: trimmedQuestion,
      config: {
        maxOutputTokens: MAX_OUTPUT_TOKENS,
      },
    });

    const ans = sanitizeOutput(response.text || "");
    return res.status(200).json({ success: true, ans });
  } catch (error) {
    next(error);
  }
};

export default askGemini;
