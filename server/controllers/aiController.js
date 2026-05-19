const { analyzeComplaint } = require("../utils/aiService");

/**
 * @desc    Analyze complaint using AI
 * @route   POST /api/ai/analyze
 * @access  Private
 */
const analyzeComplaintAI = async (req, res, next) => {
  try {
    const { title, description, category, location, name } = req.body;

    // Validate required fields
    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, description, and category are required for AI analysis",
      });
    }

    // Run AI analysis
    const analysis = await analyzeComplaint({
      title,
      description,
      category,
      location: location || "Not specified",
      name: name || "User",
    });

    res.status(200).json({
      success: true,
      message: "AI analysis completed successfully",
      data: analysis,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { analyzeComplaintAI };
