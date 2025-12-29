const express = require("express");
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Chat endpoint that uses centralized Gemini API key
router.post("/chat/message", async (req, res) => {
  try {
    const { message, language = "auto", userName } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        error: "Message is required",
      });
    }

    // Get Gemini API key from environment variables
    const geminiApiKey = process.env.GEMINI_API_KEY;

    if (!geminiApiKey) {
      console.error("GEMINI_API_KEY not found in environment variables");
      return res.status(500).json({
        success: false,
        error: "Gemini API key not configured on server",
      });
    }

    // Initialize Gemini AI with latest experimental model
    const genAI = new GoogleGenerativeAI(geminiApiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash-exp",
      generationConfig: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
        maxOutputTokens: 1024,
      },
    });

    // Build the prompt
    let prompt = message;

    // Add language instruction if specified
    if (language && language !== "auto") {
      const languageMap = {
        en: "English",
        es: "Spanish",
        fr: "French",
        de: "German",
        hi: "Hindi",
        zh: "Chinese",
        ja: "Japanese",
        ko: "Korean",
        ar: "Arabic",
        pt: "Portuguese",
        ru: "Russian",
      };

      const languageName = languageMap[language] || "English";
      prompt = `Please respond in ${languageName}. User message: ${message}`;
    }

    // Add context about TwinSaathi if the user is asking about the assistant
    const contextPrompt = `You are TwinSaathi, a helpful AI assistant. You help users with their tasks, questions, and provide information in a friendly manner. 
    
User${userName ? ` (${userName})` : ""} asked: ${prompt}`;

    // Generate response
    const result = await model.generateContent(contextPrompt);
    const response = await result.response;
    const responseText = response.text();

    res.json({
      success: true,
      response: responseText,
      language: language,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error in chat endpoint:", error);

    // Handle quota/rate limit errors with detailed message
    if (error.status === 429) {
      const retryAfter = error.errorDetails?.find((d) =>
        d["@type"]?.includes("RetryInfo")
      )?.retryDelay;
      return res.status(429).json({
        success: false,
        error: "Rate limit exceeded",
        details: `The AI service rate limit has been reached. Please wait ${
          retryAfter || "a moment"
        } before trying again.`,
        retryAfter: retryAfter,
      });
    }

    // Handle model not found errors
    if (error.status === 404) {
      return res.status(500).json({
        success: false,
        error: "AI model unavailable",
        details:
          "The requested AI model is not available. Please try again later or contact support.",
      });
    }

    // Handle authentication errors
    if (error.status === 401 || error.status === 403) {
      return res.status(500).json({
        success: false,
        error: "API authentication error",
        details:
          "There is an issue with the API key configuration. Please contact support.",
      });
    }

    res.status(500).json({
      success: false,
      error: "Failed to generate response",
      details: error.message || "An unexpected error occurred",
    });
  }
});

module.exports = router;
