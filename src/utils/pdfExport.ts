import { jsPDF } from 'jspdf';
import {
  BANNER_STATS,
  CAREER_TIMELINE,
  FEATURED_CASE_STUDIES,
  PORTFOLIO_PROFILE,
} from '../data/portfolioData';

export interface RoleFitPdfPayload {
  mode: 'gemini' | 'offline';
  score: number;
  recommendedCv: string;
  summary: string;
  matchedCapabilities: string[];
  relevantEvidence: string[];
  considerations?: string[];
  interviewQuestions?: Array<{ question: string; talkingPoint: string }>;
}

const PAGE_W = 210; // A4 mm
const PAGE_H = 297;
const MARGIN = 15;
const CONTENT_W = PAGE_W - MARGIN * 2;

function ensureSpace(doc: jsPDF, y: number, needed: number): number {
  if (y + needed > PAGE_H - MARGIN) {
    doc.addPage();
    return MARGIN;
  }
  return y;
}

export function downloadExecutiveDossierPdf(): void {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  let y = MARGIN;

  // Header accent bar
  doc.setFillColor(7, 20, 43);
  doc.rect(0, 0, PAGE_W, 34, 'F');
  doc.setFillColor(0, 149, 217);
  doc.rect(0, 34, PAGE_W, 1.2, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(PORTFOLIO_PROFILE.name, MARGIN, 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(125, 249, 255);
  doc.text(PORTFOLIO_PROFILE.subtitle, MARGIN, 21.5);

  doc.setTextColor(212, 226, 244);
  doc.setFontSize(8.5);
  doc.text(
    `${PORTFOLIO_PROFILE.location}  |  ${PORTFOLIO_PROFILE.email}  |  ${PORTFOLIO_PROFILE.phone}  |  linkedin.com/in/mkglooks`,
    MARGIN,
    28.5
  );

  y = 43;

  // Summary
  doc.setTextColor(30, 51, 84);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const summaryLines = doc.splitTextToSize(PORTFOLIO_PROFILE.heroSupporting, CONTENT_W);
  doc.text(summaryLines, MARGIN, y);
  y += summaryLines.length * 4.6 + 5;

  // 5-Stat Domain Highlights
  const boxGap = 3;
  const boxW = (CONTENT_W - boxGap * 4) / 5;
  BANNER_STATS.forEach((stat, idx) => {
    const x = MARGIN + idx * (boxW + boxGap);
    doc.setFillColor(238, 246, 255);
    doc.setDrawColor(191, 219, 254);
    doc.roundedRect(x, y, boxW, 18, 2, 2, 'FD');
    doc.setTextColor(0, 119, 182);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(stat.value, x + 3, y + 7.5);
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    const lblLines = doc.splitTextToSize(stat.label, boxW - 6);
    doc.text(lblLines.slice(0, 2), x + 3, y + 12.2);
  });
  y += 24;

  // Core Expertise
  doc.setTextColor(109, 40, 217);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('CORE EXPERTISE & TECHNOLOGY STACK', MARGIN, y);
  doc.setDrawColor(203, 213, 225);
  doc.line(MARGIN, y + 1.5, PAGE_W - MARGIN, y + 1.5);
  y += 6;

  const stackRows = [
    ['Front-End:', 'Angular (v2-v21), TypeScript, JavaScript, RxJS, Signals, NgRx Signal Store, React, Vue.js, HTML5, CSS3, SCSS'],
    ['Architecture:', 'Nx Monorepos, Micro-Frontends, Design Systems, Component Libraries, REST APIs, Microservices Integration'],
    ['Quality & Delivery:', 'Playwright, Cypress, Jest, Vitest, Cucumber BDD, Azure DevOps, Jenkins, Bamboo, WCAG 2.1/2.2 AA'],
    ['AI & 3D Web:', 'GitHub Copilot, Prompt Engineering, AI-Assisted SDLC, Three.js / WebGL, D3.js, Ionic, WebSockets'],
  ];

  doc.setFontSize(8.5);
  for (const [label, list] of stackRows) {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(label, MARGIN, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    const wrapped = doc.splitTextToSize(list, CONTENT_W - 31);
    doc.text(wrapped, MARGIN + 31, y);
    y += Math.max(5, wrapped.length * 4.2);
  }
  y += 4;

  // Anonymised Case Studies
  y = ensureSpace(doc, y, 25);
  doc.setTextColor(109, 40, 217);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('SELECTED ENTERPRISE IMPACT (CLIENT-CONFIDENTIAL)', MARGIN, y);
  doc.setDrawColor(203, 213, 225);
  doc.line(MARGIN, y + 1.5, PAGE_W - MARGIN, y + 1.5);
  y += 6.5;

  for (const study of FEATURED_CASE_STUDIES) {
    const descLines = doc.splitTextToSize(study.summary, CONTENT_W - 6);
    const cardH = 11 + descLines.length * 4;
    y = ensureSpace(doc, y, cardH + 3);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(MARGIN, y, CONTENT_W, cardH, 1.8, 1.8, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(study.title, MARGIN + 3, y + 5.2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(5, 150, 105);
    const metricsStr = study.metrics.join(' | ');
    doc.text(metricsStr, PAGE_W - MARGIN - 3, y + 5.2, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(51, 65, 85);
    doc.text(descLines, MARGIN + 3, y + 9.6);
    y += cardH + 3;
  }

  // Career History
  y = ensureSpace(doc, y + 3, 28);
  doc.setTextColor(109, 40, 217);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('CAREER HISTORY', MARGIN, y);
  doc.setDrawColor(203, 213, 225);
  doc.line(MARGIN, y + 1.5, PAGE_W - MARGIN, y + 1.5);
  y += 6;

  for (const entry of CAREER_TIMELINE) {
    y = ensureSpace(doc, y, 8);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(15, 23, 42);
    doc.text(`${entry.company}  —  ${entry.role}`, MARGIN, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    doc.text(entry.period, PAGE_W - MARGIN, y, { align: 'right' });
    doc.setDrawColor(226, 232, 240);
    doc.line(MARGIN, y + 2, PAGE_W - MARGIN, y + 2);
    y += 6.2;
  }

  // Footer
  y = ensureSpace(doc, y + 4, 14);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(71, 85, 105);
  doc.text(
    'B.Tech CSE  |  English (Fluent), Hindi (Native)  |  Dell Champion & Bronze Awards',
    MARGIN,
    PAGE_H - 11
  );
  doc.text(PORTFOLIO_PROFILE.tagline, PAGE_W - MARGIN, PAGE_H - 11, { align: 'right' });

  doc.save('Mohit_Kumar_Gupta_Executive_Dossier.pdf');
}

export function downloadRoleFitBriefPdf(analysis: RoleFitPdfPayload): void {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  let y = MARGIN;

  doc.setFillColor(7, 20, 43);
  doc.rect(0, 0, PAGE_W, 30, 'F');
  doc.setFillColor(0, 149, 217);
  doc.rect(0, 30, PAGE_W, 1.2, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('Executive Role-Fit Brief', MARGIN, 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(125, 249, 255);
  doc.text(
    `${PORTFOLIO_PROFILE.name}  |  ${PORTFOLIO_PROFILE.subtitle}`,
    MARGIN,
    20
  );

  doc.setFontSize(8);
  doc.setTextColor(212, 226, 244);
  doc.text(
    `Generated: ${new Date().toISOString().slice(0, 10)}  |  Source: ${
      analysis.mode === 'gemini' ? 'Live Gemini Verified-CV Analysis' : 'Verified-CV Scanner'
    }`,
    MARGIN,
    26
  );

  y = 40;

  // Score Summary Box
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(16, 185, 129);
  doc.roundedRect(MARGIN, y, CONTENT_W, 18, 2, 2, 'FD');

  doc.setTextColor(4, 93, 65);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text(`${analysis.score}% Alignment`, MARGIN + 4, y + 11.5);

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text(`Recommended CV: ${analysis.recommendedCv}`, PAGE_W - MARGIN - 4, y + 11.5, {
    align: 'right',
  });
  y += 24;

  // Executive Summary
  doc.setTextColor(109, 40, 217);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('EXECUTIVE SUMMARY', MARGIN, y);
  y += 5;
  doc.setTextColor(30, 51, 84);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  const sumLines = doc.splitTextToSize(analysis.summary, CONTENT_W);
  doc.text(sumLines, MARGIN, y);
  y += sumLines.length * 4.5 + 6;

  // Matched Capabilities
  const addSectionList = (title: string, items: string[]) => {
    if (!items || items.length === 0) return;
    y = ensureSpace(doc, y, 16);
    doc.setTextColor(109, 40, 217);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(title, MARGIN, y);
    y += 5;
    doc.setTextColor(30, 51, 84);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    for (const item of items) {
      const wrapped = doc.splitTextToSize(`• ${item}`, CONTENT_W - 2);
      y = ensureSpace(doc, y, wrapped.length * 4.2 + 2);
      doc.text(wrapped, MARGIN + 2, y);
      y += wrapped.length * 4.2 + 1.2;
    }
    y += 4;
  };

  addSectionList('ALIGNED CAPABILITIES', analysis.matchedCapabilities);
  addSectionList('VERIFIED EVIDENCE (CLIENT-ANONYMIZED)', analysis.relevantEvidence);
  if (analysis.considerations && analysis.considerations.length > 0) {
    addSectionList('HONEST CONSIDERATIONS & RAMP-UP', analysis.considerations);
  }

  if (analysis.interviewQuestions && analysis.interviewQuestions.length > 0) {
    y = ensureSpace(doc, y, 18);
    doc.setTextColor(109, 40, 217);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('RECOMMENDED INTERVIEW QUESTIONS', MARGIN, y);
    y += 6;
    for (const [idx, iq] of analysis.interviewQuestions.entries()) {
      const qLines = doc.splitTextToSize(`${idx + 1}. ${iq.question}`, CONTENT_W - 4);
      const tLines = doc.splitTextToSize(`Brief: ${iq.talkingPoint}`, CONTENT_W - 6);
      y = ensureSpace(doc, y, (qLines.length + tLines.length) * 4.2 + 5);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.8);
      doc.setTextColor(15, 23, 42);
      doc.text(qLines, MARGIN + 2, y);
      y += qLines.length * 4.2 + 0.5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.3);
      doc.setTextColor(71, 85, 105);
      doc.text(tLines, MARGIN + 4, y);
      y += tLines.length * 4 + 3;
    }
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Contact: ${PORTFOLIO_PROFILE.email}  |  ${PORTFOLIO_PROFILE.phone}  |  ${PORTFOLIO_PROFILE.location}  |  linkedin.com/in/mkglooks`,
    MARGIN,
    PAGE_H - 11
  );

  doc.save('Mohit_Kumar_Gupta_Role_Fit_Brief.pdf');
}
