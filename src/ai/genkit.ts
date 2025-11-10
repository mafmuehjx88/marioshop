import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

// Initialize the plugin with the API key from environment variables
// This is the secure way to handle API keys.
export const ai = genkit({
  plugins: [googleAI({apiKey: process.env.GEMINI_API_KEY})],
  model: 'googleai/gemini-2.5-flash',
});
