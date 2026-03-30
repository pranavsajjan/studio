'use server';
/**
 * @fileOverview A Genkit flow for suggesting descriptive tags, genre, and other relevant metadata for a song.
 *
 * - suggestSongMetadata - A function that handles the AI song metadata suggestion process.
 * - AISongMetadataSuggesterInput - The input type for the suggestSongMetadata function.
 * - AISongMetadataSuggesterOutput - The return type for the suggestSongMetadata function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISongMetadataSuggesterInputSchema = z.object({
  songTitle: z.string().describe('The title of the song.'),
  artistName: z.string().describe('The name of the artist or band.'),
  songDescription: z.string().optional().describe('An optional description of the song or its style, providing context for metadata generation.'),
});
export type AISongMetadataSuggesterInput = z.infer<typeof AISongMetadataSuggesterInputSchema>;

const AISongMetadataSuggesterOutputSchema = z.object({
  suggestedTags: z.array(z.string()).describe('A list of descriptive tags for the song (e.g., upbeat, instrumental, rock, 80s, acoustic, catchy, danceable, melancholic).'),
  genre: z.string().describe('The primary genre of the song (e.g., Pop, Rock, Electronic, Hip Hop, Classical, Jazz, R&B, Country, Folk, Indie, Metal, Blues, Ambient).'),
  mood: z.string().describe('The overall mood or emotion conveyed by the song (e.g., Uplifting, Melancholy, Energetic, Relaxing, Intense, Calm, Playful, Romantic, Reflective, Mysterious).'),
  instruments: z.array(z.string()).describe('A list of primary instruments heard in the song (e.g., guitar, drums, piano, synthesizer, bass, vocals, violin, saxophone, percussion, flute).'),
  tempo: z.string().describe('The tempo of the song (e.g., Fast, Medium, Slow, Upbeat, Downtempo, Mellow, Aggressive).'),
});
export type AISongMetadataSuggesterOutput = z.infer<typeof AISongMetadataSuggesterOutputSchema>;

export async function suggestSongMetadata(input: AISongMetadataSuggesterInput): Promise<AISongMetadataSuggesterOutput> {
  return aiSongMetadataSuggesterFlow(input);
}

const aiSongMetadataSuggesterPrompt = ai.definePrompt({
  name: 'aiSongMetadataSuggesterPrompt',
  input: {schema: AISongMetadataSuggesterInputSchema},
  output: {schema: AISongMetadataSuggesterOutputSchema},
  prompt: `You are an expert music metadata analyst. Your task is to analyze the provided song details and suggest relevant metadata including descriptive tags, genre, mood, instruments, and tempo.

Song Title: {{{songTitle}}}
Artist: {{{artistName}}}
{{#if songDescription}}
Description: {{{songDescription}}}
{{/if}}

Please provide the output in a structured JSON format according to the output schema.`,
});

const aiSongMetadataSuggesterFlow = ai.defineFlow(
  {
    name: 'aiSongMetadataSuggesterFlow',
    inputSchema: AISongMetadataSuggesterInputSchema,
    outputSchema: AISongMetadataSuggesterOutputSchema,
  },
  async (input) => {
    const {output} = await aiSongMetadataSuggesterPrompt(input);
    return output!;
  }
);
