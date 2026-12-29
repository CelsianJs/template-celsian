import { serve } from 'celsian';
import { app } from './app.js';

// Starts the app on your computer. Vura does not run this file: it calls `app` from app.ts.
serve(app);
