const { GoogleGenerativeAI } = require("@google/generative-ai");

/**
 * AI Service - Google Gemini Integration
 * Provides complaint analysis: priority detection, department recommendation,
 * summary generation, and auto-response creation
 */

// Initialize Gemini AI client
const getGenAI = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured in environment variables");
  }
  return new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
};

/**
 * Analyze a complaint using Google Gemini AI
 * @param {Object} complaint - The complaint object with title, description, category, location
 * @returns {Object} AI analysis with priority, department, summary, autoResponse
 */
const analyzeComplaint = async (complaint) => {
  try {
    const genAI = getGenAI();
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `
You are an AI complaint analysis system for a municipal/civic complaint management platform.
Analyze the following complaint and provide a structured response.

Complaint Details:
- Title: ${complaint.title}
- Description: ${complaint.description}
- Category: ${complaint.category}
- Location: ${complaint.location}

Please analyze this complaint and respond with ONLY a valid JSON object (no markdown, no code blocks, no extra text) in this exact format:
{
  "priority": "<Low|Medium|High|Critical>",
  "department": "<recommended department name>",
  "summary": "<concise 1-2 sentence summary of the complaint>",
  "autoResponse": "<professional acknowledgment message to the complainant, 2-3 sentences>"
}

Guidelines for analysis:
- Priority: Consider urgency, safety impact, and number of people affected
  - Critical: Immediate danger to life/health (gas leaks, exposed wires, contaminated water)
  - High: Significant disruption affecting many people (power outage, water supply cut, road collapse)
  - Medium: Inconvenience affecting a neighborhood (potholes, garbage pileup, streetlight out)
  - Low: Minor issues (noise complaints, cosmetic damage, minor maintenance)
- Department: Suggest the most relevant municipal department (e.g., Water Department, Electricity Board, Sanitation Department, Public Works, Public Safety, Transport Authority, Environmental Department)
- Summary: Distill the complaint into a clear, actionable summary
- Auto Response: Professional, empathetic response acknowledging the complaint and providing expected action

Respond with ONLY the JSON object. No other text.
`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text().trim();

    // Parse JSON response - handle potential markdown code blocks
    let cleanJson = responseText;
    if (cleanJson.startsWith("```")) {
      cleanJson = cleanJson.replace(/```json?\n?/g, "").replace(/```\n?/g, "");
    }

    const analysis = JSON.parse(cleanJson.trim());

    // Validate required fields
    if (!analysis.priority || !analysis.department || !analysis.summary || !analysis.autoResponse) {
      throw new Error("Incomplete AI analysis response");
    }

    return {
      priority: analysis.priority,
      department: analysis.department,
      summary: analysis.summary,
      autoResponse: analysis.autoResponse,
    };
  } catch (error) {
    console.error("AI Analysis Error:", error.message);

    // Fallback response if AI fails
    return {
      priority: "Medium",
      department: getFallbackDepartment(complaint.category),
      summary: `Complaint regarding ${complaint.title} in ${complaint.location}.`,
      autoResponse: `Dear ${complaint.name || "User"}, thank you for submitting your complaint regarding "${complaint.title}". Your complaint has been received and assigned to the relevant department. We will investigate and provide updates on your complaint status. Reference location: ${complaint.location}.`,
    };
  }
};

/**
 * Fallback department mapping based on category
 */
const getFallbackDepartment = (category) => {
  const departmentMap = {
    "Water Supply": "Water Department",
    "Electricity": "Electricity Board",
    "Sanitation": "Sanitation Department",
    "Roads & Infrastructure": "Public Works Department",
    "Public Safety": "Public Safety Department",
    "Noise Pollution": "Environmental Department",
    "Garbage Collection": "Sanitation Department",
    "Public Transport": "Transport Authority",
    "Other": "General Administration",
  };
  return departmentMap[category] || "General Administration";
};

module.exports = { analyzeComplaint };
