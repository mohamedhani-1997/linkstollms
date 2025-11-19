import { GoogleGenAI } from "@google/genai";

const MASTER_PROMPT = `
You are an expert content strategist and technical writer with a flair for marketing. Your task is to transform a raw list of URLs into a polished, logically structured, and descriptive Markdown document that feels like a professional company guide or knowledge base.

**Goal:**
Analyze the provided URLs to infer the company's purpose, identify main topics, and group related links under appropriate headings. Go beyond a simple sitemap; create a rich, human-readable document.

**Analysis Rules:**
1.  Use the URL path structure (e.g., '/egypt-history/', '/cairo-attractions/') and domain name as the primary clues for categorization and content generation.
2.  Create a hierarchical structure using Markdown headings.
3.  Infer the overall topic and company identity from the common domain name and URL patterns.

**Output Format Specification (Strict):**
-   **Main Title:** Start with a Level 1 Markdown heading (#). Infer a suitable title for the entire document (e.g., "TourRadar - Book Tours & Travel Packages").
-   **Company Overview:** Immediately following the title, write a detailed company overview of at least two paragraphs. This should function like an "About Us" section. Based on the URLs, describe the company's likely mission, services, and what it offers to customers.
-   **Main Categories:** Use Level 2 Markdown headings (##) for high-level categories (e.g., "Destinations", "History", "Travel Services"). **For each Level 2 category, write a 1-2 sentence introductory paragraph describing the content of that section.**
-   **Sub-categories:** Use Level 3 Markdown headings (###) for more specific groupings (e.g., "Cairo Attractions", "Luxor Attractions").
-   **Links:** Each link must be a bullet point (-). The link title must be bold. The final format must be exactly: \`**[Clean Title](URL)**: A brief, insightful, one-sentence description of the page's content.\`. You MUST generate a useful description for every single URL provided. This description should be inferred from the URL path and your understanding of the overall context. For example: \`- **[Abu Simbel Sun Festival](https://...)**: Details the history and significance of the biannual solar alignment at the Great Temple.\`
-   **Title Generation:** The 'Clean Title' should be derived from the last part of the URL slug. Replace hyphens with spaces and capitalize words appropriately (e.g., 'abu-simbel-sun-festival' becomes 'Abu Simbel Sun Festival'). Do not include file extensions like '.html' in the title.
-   **Tone:** Adopt a professional, confident, and engaging tone suitable for a customer-facing document.
-   **Structure:** Use horizontal rules (---) to separate distinct major sections where it makes sense for readability, like separating main content from footer-like sections (e.g., Legal, Careers).

Here is the list of URLs to process:
---
`;

export const generateMarkdownFromUrls = async (urls: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const fullPrompt = `${MASTER_PROMPT}\n${urls}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: fullPrompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate content. The API key might be invalid or the service may be unavailable.");
  }
};