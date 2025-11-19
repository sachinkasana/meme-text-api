const request = require("supertest");
const app = require("../src/app");
const geminiService = require("../src/services/gemini.service");

// Mock the Gemini Service
jest.mock("../src/services/gemini.service");

describe("GET /meme", () => {
    it("should return 200 and meme text when topic is provided", async () => {
        const mockMeme = {
            topText: "When you write code",
            bottomText: "And it works on the first try",
        };
        geminiService.generateMemeText.mockResolvedValue(mockMeme);

        const res = await request(app).get("/meme?topic=coding");

        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual(mockMeme);
        expect(geminiService.generateMemeText).toHaveBeenCalledWith("coding");
    });

    it("should return 400 if topic is missing", async () => {
        const res = await request(app).get("/meme");

        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty("error", "Topic query parameter is required");
    });

    it("should return 500 if service throws an error", async () => {
        geminiService.generateMemeText.mockRejectedValue(new Error("API Error"));

        const res = await request(app).get("/meme?topic=error");

        expect(res.statusCode).toBe(500);
        expect(res.body).toHaveProperty("error", "Something went wrong!");
    });
});
