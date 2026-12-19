import express from 'express';
import nodemailer from 'nodemailer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const CONTACT_RECIPIENT = process.env.CONTACT_TO_EMAIL || 'mohit0313@gmail.com';

const MOHIT_VERIFIED_CV_CONTEXT = `
STRICT VERIFIED SOURCE OF TRUTH FOR MOHIT KUMAR GUPTA:
- Name: Mohit Kumar Gupta
- Title: Senior / Lead Front-End Engineer | Frontend Architect
- Location: Almere, Netherlands (Available for Netherlands & hybrid European roles)
- Contact: mohit0313@gmail.com | +31 629325362 | https://linkedin.com/in/mkglooks | https://github.com/mkginfo
- Tagline: Think Beyond Code | Build Better Together | Embrace Innovation
- Experience Totals:
  * 15+ Years Enterprise Technology
  * 8+ Years Digital Banking
  * 4+ Years Aviation
  * 2+ Years Education
  * 4+ Years Center of Excellence (CoE)
  * Other domains: Media, Hospitality, Credit Systems
- Career Employers (KEEP CLIENT NAMES STRICTLY ANONYMOUS — NEVER NAME ANY END CLIENT):
  1. Sogeti Netherlands B.V. (Sep 2023 – Present) — Lead / Senior Front-End Engineer & Frontend Architect in European Digital Banking (commercial & consumer portals, signatory onboarding, reusable KVK company lookup, SSO, localisation, WCAG 2.2 accessibility, Nx monorepos, Angular Signals, Playwright/Azure DevOps CI/CD). Verified metrics: +35% productivity, +40% stakeholder satisfaction.
  2. Tata Consultancy Services (TCS) — Senior Front-End / Technical Lead across Digital Banking (20+ legacy financial flows migrated to modular micro-frontends; +60% runtime performance lift; -75% regression time via Cucumber BDD in Azure/Jenkins CI) and Aviation Maintenance programmes (real-time tablet apps with interactive Three.js / WebGL 3D aircraft models, live WebSocket telemetry, Ionic hybrid shells, encrypted offline exports).
  3. Magic Software Private Limited — Senior Software Engineer in EdTech (ePub Reader Chrome Extension, interactive assessment portals, -41% deployment time).
  4. Dell International Services — Frontend Engineer in UX Center of Excellence (2014 Dell Champion & Bronze Awards; 40+ reusable UI components; 15+ banking SPA proof-of-concepts).
  5. Elite Coders Software Technologies — Software Engineer (eliminating JavaScript performance bottlenecks on global enterprise web platforms).
- Verified Stack (Active Production):
  * Front-End: Angular (v2–v21), TypeScript, JavaScript, RxJS, Signals, NgRx Signal Store, React, Vue.js, HTML5, CSS3, SCSS, Tailwind CSS
  * Architecture: Nx Monorepos, Micro-Frontends, Reusable Component Libraries, Design Systems, REST APIs, Microservices Integration
  * Hybrid & Backend: Ionic, React Native, Node.js, WebSockets
  * Testing & Delivery: Playwright, Cypress, Jest, Vitest, Jasmine, Karma, Cucumber BDD, WebdriverIO, Azure DevOps, Azure Pipelines, Jenkins, Bamboo, Git, Agile Scrum/Kanban
  * AI-Assisted Engineering (Active): GitHub Copilot, Prompt Engineering, AI-Assisted Development, Code Refactoring, Automated Test Authoring
  * Accessibility & Visualization: WCAG 2.1/2.2 AA, Semantic HTML, ARIA, Three.js, WebGL, D3.js, Plotly.js, Google Analytics, A/B Testing, Feature Flags
- Currently Exploring (clearly label as Exploring, NOT multi-year production):
  * Figma-to-Playwright autonomous test synthesis, AI visual regression, multi-agent PR review pipelines, WebGPU / sustainable low-carbon web architecture.
- Two Official CV Editions:
  * Standard Senior / Lead Front-End CV
  * Engineering Lead / Manager CV
- Education & Languages: B.Tech CSE; English (Fluent), Hindi (Native).

HARD GUARDRAILS:
1. NEVER reveal, guess, or invent client company names (use domain descriptions like "European digital banking" or "commercial aviation" only).
2. NEVER invent dates, team sizes, user counts, revenue figures, certifications, or skill percentage scores.
3. Clearly separate Active Production experience from Currently Exploring topics.
4. Keep answers executive, crisp, factual, and helpful for recruiters, hiring managers, and engineering leaders.
`;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) return null;
  const port = Number(process.env.SMTP_PORT) || 587;
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const from = process.env.SMTP_FROM?.trim() || user;
  return { host, port, secure, user, pass, from };
}

function sanitizeHeaderText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\r\n\0]+/g, ' ').trim().slice(0, maxLen);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function extractGeminiError(err: unknown): { status: number; code: string; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (/403|PERMISSION_DENIED|API_KEY_INVALID|400/i.test(raw)) {
    return {
      status: 502,
      code: 'GEMINI_KEY_ERROR',
      message: 'Gemini service rejected the request. Please check your secret configuration.',
    };
  }
  if (/429|RESOURCE_EXHAUSTED/i.test(raw)) {
    return {
      status: 429,
      code: 'GEMINI_RATE_LIMIT',
      message: 'Gemini quota limit reached right now. You can use Verified-CV Offline Mode below.',
    };
  }
  return {
    status: 502,
    code: 'GEMINI_UPSTREAM_ERROR',
    message: 'Live Gemini reasoning is temporarily unreachable. You can switch to Verified-CV Offline Mode.',
  };
}

interface SanitizedHistoryTurn {
  sender: 'user' | 'twin';
  text: string;
}

const VALID_ACTION_TARGETS = new Set([
  'overview',
  'mind-map',
  'projects',
  'journey',
  'ai-lab',
  'cv-standard',
  'cv-manager',
  'cv-infographic',
  '3d-aircraft',
]);

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/capabilities', (_req, res) => {
    res.json({
      geminiEnabled: Boolean(process.env.GEMINI_API_KEY?.trim()),
      smtpEnabled: Boolean(getSmtpConfig()),
      contactRecipient: CONTACT_RECIPIENT,
    });
  });

  app.post('/api/ai-twin', async (req, res) => {
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const audienceMode =
      req.body?.audienceMode === 'architect' || req.body?.audienceMode === 'leadership'
        ? req.body.audienceMode
        : 'recruiter';

    if (!rawMessage || rawMessage.length > 2000) {
      res.status(400).json({ error: 'Please provide a valid question (1–2000 characters).' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        code: 'GEMINI_UNAVAILABLE',
        error: 'Live Gemini AI is not configured on this server. Use Verified-CV Offline Mode.',
      });
      return;
    }

    const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];
    const safeHistory: SanitizedHistoryTurn[] = rawHistory
      .slice(-6)
      .filter(
        (item: unknown): item is SanitizedHistoryTurn =>
          Boolean(item) &&
          typeof item === 'object' &&
          ((item as SanitizedHistoryTurn).sender === 'user' ||
            (item as SanitizedHistoryTurn).sender === 'twin') &&
          typeof (item as SanitizedHistoryTurn).text === 'string'
      )
      .map((item) => ({
        sender: item.sender,
        text: item.text.slice(0, 800),
      }));

    const historyTranscript =
      safeHistory.length > 0
        ? `Recent conversation:\n${safeHistory
            .map((t) => `${t.sender === 'user' ? 'Visitor' : 'AI Twin'}: ${t.text}`)
            .join('\n')}\n\n`
        : '';

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        generation_config: { thinking_level: 'low' },
        system_instruction: `${MOHIT_VERIFIED_CV_CONTEXT}
You are Mohit Kumar Gupta's AI Portfolio Twin responding to a ${audienceMode} visitor.
Respond clearly in 2–4 crisp sentences (max ~110 words) grounded strictly in the verified CV facts above.
Suggest up to 2 valid navigation actions using ONLY these target ids:
- "overview", "mind-map", "projects", "journey", "ai-lab" (page navigation)
- "cv-standard", "cv-manager", "cv-infographic" (CV viewer)
- "3d-aircraft" (3D WebGL model)`,
        input: `${historyTranscript}Visitor question: ${rawMessage}`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              reply: { type: 'string', description: 'Factual grounded answer in 2-4 crisp sentences.' },
              followUpQuestion: {
                type: 'string',
                description: 'One concise optional follow-up prompt the visitor can click next.',
              },
              suggestedActions: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    label: { type: 'string' },
                    targetId: { type: 'string' },
                  },
                  required: ['label', 'targetId'],
                },
              },
            },
            required: ['reply', 'suggestedActions'],
          },
        },
      });

      const rawJson = interaction.output_text?.trim() || '{}';
      const parsed = JSON.parse(rawJson) as {
        reply?: string;
        followUpQuestion?: string;
        suggestedActions?: Array<{ label?: string; targetId?: string }>;
      };

      const safeActions = (parsed.suggestedActions ?? [])
        .filter(
          (a): a is { label: string; targetId: string } =>
            typeof a?.label === 'string' &&
            typeof a?.targetId === 'string' &&
            VALID_ACTION_TARGETS.has(a.targetId)
        )
        .slice(0, 2)
        .map((a) => ({
          label: a.label.slice(0, 36),
          targetId: a.targetId,
        }));

      res.json({
        mode: 'gemini',
        reply: parsed.reply?.trim() || 'Grounded summary ready.',
        followUpQuestion: parsed.followUpQuestion?.trim() || undefined,
        suggestedActions: safeActions,
      });
    } catch (err) {
      const mapped = extractGeminiError(err);
      res.status(mapped.status).json({
        code: mapped.code,
        error: mapped.message,
      });
    }
  });

  app.post('/api/role-fit', async (req, res) => {
    const jd = typeof req.body?.jobDescription === 'string' ? req.body.jobDescription.trim() : '';
    if (jd.length < 10 || jd.length > 8000) {
      res.status(400).json({ error: 'Please provide 10–8000 characters of role requirements.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        code: 'GEMINI_UNAVAILABLE',
        error: 'Live Gemini Role-Fit evaluation is not configured. Use Verified-CV Scanner mode.',
      });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        generation_config: { thinking_level: 'low' },
        system_instruction: `${MOHIT_VERIFIED_CV_CONTEXT}
Analyze how well Mohit Kumar Gupta matches the supplied job description.
Be honest and objective: highlight genuine verified strengths, explicitly distinguish any gaps or Exploratory-only skills (without inflating), recommend which CV edition fits best, and propose 3 tailored interview questions with grounded talking points.`,
        input: `Job Description / Requirements:\n${jd}`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              score: { type: 'integer', description: 'Alignment score from 50 to 99.' },
              recommendedCv: {
                type: 'string',
                description: 'Either "Senior / Lead Front-End CV" or "Engineering Lead / Manager CV".',
              },
              summary: { type: 'string', description: '2-3 sentence executive fit verdict.' },
              matchedCapabilities: {
                type: 'array',
                items: { type: 'string' },
                description: '3-5 verified strengths matching the role.',
              },
              relevantEvidence: {
                type: 'array',
                items: { type: 'string' },
                description: '2-4 concrete CV outcomes without naming any end clients.',
              },
              considerations: {
                type: 'array',
                items: { type: 'string' },
                description: '1-2 honest gaps or ramp-up considerations if applicable.',
              },
              interviewQuestions: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    question: { type: 'string' },
                    talkingPoint: { type: 'string' },
                  },
                  required: ['question', 'talkingPoint'],
                },
                description: '3 structured recruiter/architect interview questions + verified answer brief.',
              },
            },
            required: [
              'score',
              'recommendedCv',
              'summary',
              'matchedCapabilities',
              'relevantEvidence',
              'considerations',
              'interviewQuestions',
            ],
          },
        },
      });

      const rawJson = interaction.output_text?.trim() || '{}';
      const parsed = JSON.parse(rawJson) as {
        score?: number;
        recommendedCv?: string;
        summary?: string;
        matchedCapabilities?: string[];
        relevantEvidence?: string[];
        considerations?: string[];
        interviewQuestions?: Array<{ question?: string; talkingPoint?: string }>;
      };

      const clampedScore = Math.min(99, Math.max(50, Math.round(Number(parsed.score) || 85)));
      const recommendedCv =
        parsed.recommendedCv === 'Engineering Lead / Manager CV'
          ? 'Engineering Lead / Manager CV'
          : 'Senior / Lead Front-End CV';

      res.json({
        mode: 'gemini',
        score: clampedScore,
        recommendedCv,
        summary: parsed.summary?.trim() || 'Evaluated against Mohit’s verified engineering track record.',
        matchedCapabilities: (parsed.matchedCapabilities ?? []).slice(0, 5),
        relevantEvidence: (parsed.relevantEvidence ?? []).slice(0, 4),
        considerations: (parsed.considerations ?? []).slice(0, 3),
        interviewQuestions: (parsed.interviewQuestions ?? [])
          .filter((q) => q?.question && q?.talkingPoint)
          .slice(0, 3),
      });
    } catch (err) {
      const mapped = extractGeminiError(err);
      res.status(mapped.status).json({
        code: mapped.code,
        error: mapped.message,
      });
    }
  });

  app.post('/api/ai-twin/stream', async (req, res) => {
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const audienceMode =
      req.body?.audienceMode === 'architect' || req.body?.audienceMode === 'leadership'
        ? req.body.audienceMode
        : 'recruiter';

    if (!rawMessage || rawMessage.length > 2000) {
      res.status(400).json({ error: 'Please provide a valid question (1–2000 characters).' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        code: 'GEMINI_UNAVAILABLE',
        error: 'Live Gemini streaming is not configured on this server. Use Verified-CV Offline Mode.',
      });
      return;
    }

    const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];
    const safeHistory: SanitizedHistoryTurn[] = rawHistory
      .slice(-6)
      .filter(
        (item: unknown): item is SanitizedHistoryTurn =>
          Boolean(item) &&
          typeof item === 'object' &&
          ((item as SanitizedHistoryTurn).sender === 'user' ||
            (item as SanitizedHistoryTurn).sender === 'twin') &&
          typeof (item as SanitizedHistoryTurn).text === 'string'
      )
      .map((item) => ({
        sender: item.sender,
        text: item.text.slice(0, 800),
      }));

    const historyTranscript =
      safeHistory.length > 0
        ? `Recent conversation:\n${safeHistory
            .map((t) => `${t.sender === 'user' ? 'Visitor' : 'AI Twin'}: ${t.text}`)
            .join('\n')}\n\n`
        : '';

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const writeEvent = (payload: Record<string, unknown>) => {
      if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    try {
      const stream = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        stream: true,
        generation_config: { thinking_level: 'low' },
        system_instruction: `${MOHIT_VERIFIED_CV_CONTEXT}
You are Mohit Kumar Gupta's AI Portfolio Twin responding to a ${audienceMode} visitor.
Write clearly in 2–4 crisp plain-text sentences (max ~115 words) strictly grounded in the verified CV facts above. Do not use markdown headings or code fences.`,
        input: `${historyTranscript}Visitor question: ${rawMessage}`,
      });

      for await (const event of stream) {
        if (res.writableEnded) break;
        if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
          writeEvent({ type: 'delta', text: event.delta.text });
        }
      }

      writeEvent({ type: 'done' });
      res.end();
    } catch (err) {
      const mapped = extractGeminiError(err);
      writeEvent({ type: 'error', code: mapped.code, error: mapped.message });
      res.end();
    }
  });

  app.post('/api/ai-lab/run', async (req, res) => {
    const promptText = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
    const workflowLabel = sanitizeHeaderText(req.body?.workflowLabel, 80) || 'Frontend Engineering';

    if (promptText.length < 10 || promptText.length > 4000) {
      res.status(400).json({ error: 'Please provide a prompt between 10 and 4000 characters.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        code: 'GEMINI_UNAVAILABLE',
        error: 'Live Gemini prompt runner is not configured. Showing the curated reference output.',
      });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        generation_config: { thinking_level: 'low' },
        system_instruction: `You are a Principal Frontend Architect demonstrating enterprise-grade AI-assisted engineering for the "${workflowLabel}" workflow.
Generate concise, production-quality TypeScript / Angular Signals / Playwright code or an ADR response plus 3 concise architectural review guardrails. Never fabricate client names or include raw secrets.`,
        input: promptText,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              outputTitle: { type: 'string' },
              outputCode: { type: 'string' },
              guardrails: {
                type: 'array',
                items: { type: 'string' },
              },
            },
            required: ['outputTitle', 'outputCode', 'guardrails'],
          },
        },
      });

      const rawJson = interaction.output_text?.trim() || '{}';
      const parsed = JSON.parse(rawJson) as {
        outputTitle?: string;
        outputCode?: string;
        guardrails?: string[];
      };

      res.json({
        mode: 'gemini',
        outputTitle: parsed.outputTitle?.trim() || 'Live Gemini Architecture Output',
        outputCode: parsed.outputCode?.trim() || '// No output generated.',
        guardrails: (parsed.guardrails ?? []).slice(0, 4),
      });
    } catch (err) {
      const mapped = extractGeminiError(err);
      res.status(mapped.status).json({
        code: mapped.code,
        error: mapped.message,
      });
    }
  });

  app.post('/api/contact', async (req, res) => {
    const cleanName = sanitizeHeaderText(req.body?.name, 100);
    const cleanEmail = sanitizeHeaderText(req.body?.email, 160);
    const cleanTopic = sanitizeHeaderText(req.body?.topic, 80) || 'General Inquiry';
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 4000) : '';

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail);
    if (cleanName.length < 2 || !emailValid || rawMessage.length < 10) {
      res.status(400).json({
        error: 'Please enter your name, a valid email address, and a message (at least 10 characters).',
      });
      return;
    }

    const subjectText = `[Portfolio · ${cleanTopic}] Inquiry from ${cleanName}`;
    const bodyText = [
      `Portfolio Contact Inquiry`,
      `----------------------------------------`,
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      `Topic: ${cleanTopic}`,
      `Submitted: ${new Date().toISOString()}`,
      ``,
      `Message:`,
      rawMessage,
    ].join('\n');

    const mailtoHref = `mailto:${CONTACT_RECIPIENT}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    const smtp = getSmtpConfig();
    if (!smtp) {
      res.json({
        ok: true,
        delivered: false,
        mode: 'mailto',
        recipient: CONTACT_RECIPIENT,
        mailtoHref,
        formattedSummary: bodyText,
        message: `Email details prepared for ${CONTACT_RECIPIENT}. Direct server mail delivery requires SMTP settings, so you can send immediately via your email client.`,
      });
      return;
    }

    try {
      const transporter = nodemailer.createTransport({
        host: smtp.host,
        port: smtp.port,
        secure: smtp.secure,
        auth: {
          user: smtp.user,
          pass: smtp.pass,
        },
      });

      await transporter.sendMail({
        from: smtp.from,
        to: CONTACT_RECIPIENT,
        replyTo: cleanEmail,
        subject: subjectText,
        text: bodyText,
        html: `
          <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6;">
            <h2 style="margin-bottom: 8px; color: #0369a1;">New Portfolio Inquiry</h2>
            <p><strong>Name:</strong> ${escapeHtml(cleanName)}<br/>
               <strong>Email:</strong> ${escapeHtml(cleanEmail)}<br/>
               <strong>Topic:</strong> ${escapeHtml(cleanTopic)}</p>
            <hr style="border: 0; border-top: 1px solid #cbd5e1; margin: 16px 0;" />
            <p style="white-space: pre-wrap;">${escapeHtml(rawMessage)}</p>
          </div>
        `,
      });

      res.json({
        ok: true,
        delivered: true,
        mode: 'smtp',
        recipient: CONTACT_RECIPIENT,
        mailtoHref,
        formattedSummary: bodyText,
        message: `Your message has been emailed directly to ${CONTACT_RECIPIENT}.`,
      });
    } catch {
      res.status(502).json({
        ok: false,
        delivered: false,
        mode: 'mailto',
        recipient: CONTACT_RECIPIENT,
        mailtoHref,
        formattedSummary: bodyText,
        error: `Could not complete direct mail dispatch; you can send directly to ${CONTACT_RECIPIENT} with your email app below.`,
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
