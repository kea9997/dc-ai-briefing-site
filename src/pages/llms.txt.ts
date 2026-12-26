import type { APIRoute } from 'astro';
import { briefingGuide } from '../lib/discovery';

export const GET: APIRoute = () => briefingGuide(false);
