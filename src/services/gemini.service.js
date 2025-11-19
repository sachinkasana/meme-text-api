const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateMemeText = async (topic) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

    const prompt = `Generate a funny 2-line meme text about "${topic}". 
    Return ONLY a JSON object with the following format:
    {
      "topText": "string",
      "bottomText": "string"
    }
    Do not include markdown formatting or code blocks. Just the raw JSON string.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Clean up potential markdown code blocks if the model ignores instructions
    const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return JSON.parse(cleanText);
  } catch (error) {
    console.error("Error generating meme text:", error);
    throw new Error("Failed to generate meme text");
  }
};

module.exports = { generateMemeText };
