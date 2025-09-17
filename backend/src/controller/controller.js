import generateContent from "../servivces/ai.services.js";

const getcode = async (req, res) => {
  try {
    const { code } = req.body; // ✅ FIXED here

    if (!code) {
      return res.status(400).send("Code is required");
    }

    const prompt = `
You are a professional code reviewer.

Please review the following code and respond with:
1. ✅ Bugs
2. 💡 Suggestions
3. 🎨 UI/UX improvements

\`\`\`jsx
${code}
\`\`\``;

    const response = await generateContent(prompt); // ✅ Assuming correct service
    res.send(response);         

  } catch (error) {
    console.error("Gemini Error:", error.message);
    res.status(500).send("Failed to get response from Gemini");
  }
};

export default getcode;
