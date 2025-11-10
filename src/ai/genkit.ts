
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import { Plugin } from 'genkit';

// Initialize the plugin with the API key from environment variables
// This is the secure way to handle API keys.

const plugins: Plugin[] = [];

// Only add the Google AI plugin if the API key is available.
// This allows the app to deploy and run even if AI features are disabled.
if (process.env.GEMINI_API_KEY) {
  plugins.push(googleAI({apiKey: process.env.GEMINI_API_KEY}));
}

export const ai = genkit({
  plugins: plugins,
  model: 'googleai/gemini-2.5-flash',
});
