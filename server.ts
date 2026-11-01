import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Data storage directory
const DATA_DIR = path.resolve(__dirname, 'data');
const RESERVATIONS_FILE = path.join(DATA_DIR, 'reservations.json');

// Ensure data directory and file exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

if (!fs.existsSync(RESERVATIONS_FILE)) {
  const initialReservations = [
    {
      id: 'eo-demo-001',
      code: 'EO-1024',
      customer_name: 'Arthur Pendelton',
      email: 'arthur.p@example.com',
      phone: '+1 (212) 555-8921',
      reservation_date: '2026-11-06',
      reservation_time: '19:30',
      guest_count: 4,
      special_request: 'Window table overlooking hearth; Celebrating wedding anniversary.',
      status: 'confirmed',
      created_at: '2026-10-30T18:20:00.000Z',
    },
    {
      id: 'eo-demo-002',
      code: 'EO-1025',
      customer_name: 'Elena Rostova',
      email: 'elena.rostova@example.com',
      phone: '+1 (917) 555-4310',
      reservation_date: '2026-11-07',
      reservation_time: '20:00',
      guest_count: 2,
      special_request: 'Gluten sensitivity for one guest. Sommelier wine pairing requested.',
      status: 'pending',
      created_at: '2026-10-31T14:15:00.000Z',
    },
  ];
  fs.writeFileSync(RESERVATIONS_FILE, JSON.stringify(initialReservations, null, 2), 'utf-8');
}

// Security Middleware (OWASP A05)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  // Allow AI Studio preview iframe while securing external framing
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

// JSON body parser with payload limit (OWASP A04)
app.use(express.json({ limit: '100kb' }));

// Helper to read reservations safely
function getReservations(): any[] {
  try {
    const raw = fs.readFileSync(RESERVATIONS_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading reservations file:', err);
    return [];
  }
}

// Helper to save reservations safely
function saveReservations(data: any[]): boolean {
  try {
    fs.writeFileSync(RESERVATIONS_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error saving reservations file:', err);
    return false;
  }
}

// Input sanitizer helper (OWASP A03)
function sanitizeText(str: any): string {
  if (typeof str !== 'string') return '';
  return str.trim().replace(/[<>]/g, '');
}

// Email validator (OWASP A03)
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Phone validator (OWASP A03)
function isValidPhone(phone: string): boolean {
  // Strip out spaces, dashes, parentheses, plus signs
  const digitsOnly = phone.replace(/[\s\-\(\)\+\.]/g, '');
  return digitsOnly.length >= 7 && digitsOnly.length <= 16 && /^\d+$/.test(digitsOnly);
}

// API Routes
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    restaurant: 'EMBER & OAK',
    serverTime: new Date().toISOString(),
    database: 'active',
  });
});

app.get('/api/reservations', (_req: Request, res: Response) => {
  const all = getReservations();
  // Return sanitized view (newest first)
  const sorted = [...all].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
  res.json({ success: true, count: sorted.length, reservations: sorted });
});

app.post('/api/reservations', (req: Request, res: Response): void => {
  const {
    customer_name,
    email,
    phone,
    reservation_date,
    reservation_time,
    guest_count,
    special_request,
  } = req.body;

  // Validation
  const cleanName = sanitizeText(customer_name);
  const cleanEmail = sanitizeText(email).toLowerCase();
  const cleanPhone = sanitizeText(phone);
  const cleanDate = sanitizeText(reservation_date);
  const cleanTime = sanitizeText(reservation_time);
  const cleanNotes = sanitizeText(special_request);
  const guests = parseInt(guest_count, 10);

  if (!cleanName || cleanName.length < 2 || cleanName.length > 80) {
    res.status(400).json({ success: false, error: 'Please provide a valid guest name (2-80 characters).' });
    return;
  }

  if (!cleanEmail || !isValidEmail(cleanEmail)) {
    res.status(400).json({ success: false, error: 'Please provide a valid contact email address.' });
    return;
  }

  if (!cleanPhone || !isValidPhone(cleanPhone)) {
    res.status(400).json({ success: false, error: 'Please provide a valid contact telephone number.' });
    return;
  }

  if (!cleanDate || !/^\d{4}-\d{2}-\d{2}$/.test(cleanDate)) {
    res.status(400).json({ success: false, error: 'Please select a valid reservation date.' });
    return;
  }

  if (!cleanTime) {
    res.status(400).json({ success: false, error: 'Please select a preferred seating time.' });
    return;
  }

  if (isNaN(guests) || guests < 1 || guests > 12) {
    res.status(400).json({ success: false, error: 'Party size must be between 1 and 12 guests.' });
    return;
  }

  // Generate Reference Code
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const code = `EO-${randomSuffix}`;
  const id = `res_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  const newReservation = {
    id,
    code,
    customer_name: cleanName,
    email: cleanEmail,
    phone: cleanPhone,
    reservation_date: cleanDate,
    reservation_time: cleanTime,
    guest_count: guests,
    special_request: cleanNotes || 'None',
    status: 'pending',
    created_at: new Date().toISOString(),
  };

  const currentList = getReservations();
  currentList.push(newReservation);
  const saved = saveReservations(currentList);

  if (!saved) {
    res.status(500).json({ success: false, error: 'Failed to record reservation. Please try again.' });
    return;
  }

  res.status(201).json({
    success: true,
    message: "Reservation request received. Our maître d' will review and confirm availability.",
    reservation: newReservation,
  });
});

// Vite middleware in dev or static files in production
async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        host: '0.0.0.0',
        port: PORT,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[EMBER & OAK] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
