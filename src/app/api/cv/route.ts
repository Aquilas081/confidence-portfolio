import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { cv } from "@/content/cv";

export const runtime = "nodejs";

/**
 * Generates the CV as a real, text-selectable PDF from src/content/cv.ts.
 * No binary asset in the repo, no drift between the site and the document.
 */

const PAGE = { width: 595.28, height: 841.89 }; // A4 @ 72dpi
const MARGIN = { x: 52, top: 54, bottom: 54 };
const INK = rgb(0.043, 0.055, 0.09);
const MUTED = rgb(0.36, 0.4, 0.47);
const ACCENT = rgb(0.18, 0.35, 0.85);
const RULE = rgb(0.85, 0.87, 0.9);

type Ctx = {
  doc: PDFDocument;
  page: PDFPage;
  y: number;
  bold: PDFFont;
  regular: PDFFont;
};

function newPage(ctx: Omit<Ctx, "page" | "y">) {
  const page = ctx.doc.addPage([PAGE.width, PAGE.height]);
  return { ...ctx, page, y: PAGE.height - MARGIN.top };
}

function ensure(ctx: Ctx, needed: number) {
  if (ctx.y - needed < MARGIN.bottom) {
    return newPage({ doc: ctx.doc, bold: ctx.bold, regular: ctx.regular });
  }
  return ctx;
}

/** Greedy wrap with a hard character fallback for unbreakable strings. */
function wrap(text: string, font: PDFFont, size: number, maxWidth: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
      continue;
    }
    if (current) lines.push(current);
    if (font.widthOfTextAtSize(word, size) > maxWidth) {
      // Break a very long token
      let chunk = "";
      for (const char of word) {
        if (font.widthOfTextAtSize(chunk + char, size) > maxWidth) {
          lines.push(chunk);
          chunk = char;
        } else {
          chunk += char;
        }
      }
      current = chunk;
    } else {
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawParagraph(
  ctx: Ctx,
  text: string,
  {
    size = 9.5,
    font,
    color = INK,
    lineHeight = 1.45,
    x = MARGIN.x,
    maxWidth = PAGE.width - MARGIN.x * 2,
    spacingAfter = 0,
  }: {
    size?: number;
    font?: PDFFont;
    color?: ReturnType<typeof rgb>;
    lineHeight?: number;
    x?: number;
    maxWidth?: number;
    spacingAfter?: number;
  } = {},
): Ctx {
  const useFont = font ?? ctx.regular;
  const lines = wrap(text, useFont, size, maxWidth);
  const step = size * lineHeight;

  for (const line of lines) {
    ctx = ensure(ctx, step);
    ctx.page.drawText(line, { x, y: ctx.y - size, size, font: useFont, color });
    ctx.y -= step;
  }
  ctx.y -= spacingAfter;
  return ctx;
}

function sectionTitle(ctx: Ctx, title: string): Ctx {
  // Keep the heading together with a meaningful slice of its content, so a
  // section never starts as the last line on a page.
  ctx = ensure(ctx, 132);
  ctx.page.drawText(title.toUpperCase(), {
    x: MARGIN.x,
    y: ctx.y - 9,
    size: 8.5,
    font: ctx.bold,
    color: ACCENT,
  });
  ctx.y -= 16;
  ctx.page.drawLine({
    start: { x: MARGIN.x, y: ctx.y },
    end: { x: PAGE.width - MARGIN.x, y: ctx.y },
    thickness: 0.6,
    color: RULE,
  });
  ctx.y -= 14;
  return ctx;
}

function rightAligned(ctx: Ctx, text: string, size: number, color: ReturnType<typeof rgb>) {
  const width = ctx.regular.widthOfTextAtSize(text, size);
  ctx.page.drawText(text, {
    x: PAGE.width - MARGIN.x - width,
    y: ctx.y,
    size,
    font: ctx.regular,
    color,
  });
}

export async function GET() {
  const doc = await PDFDocument.create();
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const regular = await doc.embedFont(StandardFonts.Helvetica);

  doc.setTitle(`${cv.name} — Curriculum Vitae`);
  doc.setAuthor(cv.name);
  doc.setSubject("Curriculum Vitae — Law, Data and Artificial Intelligence");
  doc.setKeywords(["LL.B", "Nigerian Bar", "AI", "Data Science", "Legal Technology"]);
  doc.setProducer("confidenceokwelle.com");
  doc.setCreationDate(new Date());

  let ctx: Ctx = newPage({ doc, bold, regular });

  /* ---------------------------------------------------------------- */
  /* Header                                                           */
  /* ---------------------------------------------------------------- */
  ctx.page.drawRectangle({
    x: 0,
    y: PAGE.height - 6,
    width: PAGE.width,
    height: 6,
    color: ACCENT,
  });

  ctx.page.drawText(cv.name, {
    x: MARGIN.x,
    y: ctx.y - 26,
    size: 26,
    font: bold,
    color: INK,
  });
  ctx.y -= 40;

  ctx = drawParagraph(ctx, cv.headline, {
    size: 10,
    font: bold,
    color: MUTED,
    spacingAfter: 2,
  });
  ctx = drawParagraph(ctx, cv.tagline, {
    size: 9.5,
    color: ACCENT,
    spacingAfter: 8,
  });

  const contactLine = [cv.location, cv.email, ...cv.links.map((l) => `${l.label}: ${l.value}`)].join("   •   ");
  ctx = drawParagraph(ctx, contactLine, { size: 8, color: MUTED, spacingAfter: 4 });

  ctx.page.drawLine({
    start: { x: MARGIN.x, y: ctx.y - 4 },
    end: { x: PAGE.width - MARGIN.x, y: ctx.y - 4 },
    thickness: 1,
    color: RULE,
  });
  ctx.y -= 22;

  /* ---------------------------------------------------------------- */
  /* Profile                                                          */
  /* ---------------------------------------------------------------- */
  ctx = sectionTitle(ctx, "Professional Profile");
  for (const line of cv.profile) {
    ctx = drawParagraph(ctx, line, { size: 9.5, spacingAfter: 5 });
  }
  ctx.y -= 6;

  /* ---------------------------------------------------------------- */
  /* Experience                                                       */
  /* ---------------------------------------------------------------- */
  ctx = sectionTitle(ctx, "Professional Experience");
  for (const role of cv.experience) {
    ctx = ensure(ctx, 46);
    ctx.page.drawText(role.role, {
      x: MARGIN.x,
      y: ctx.y - 10,
      size: 10.5,
      font: bold,
      color: INK,
    });
    rightAligned(ctx, role.period, 8.5, MUTED);
    ctx.y -= 14;

    ctx = drawParagraph(ctx, `${role.org} — ${role.location}`, {
      size: 9,
      color: ACCENT,
      spacingAfter: 4,
    });

    for (const bullet of role.bullets) {
      const startY = ctx.y;
      ctx.page.drawCircle({ x: MARGIN.x + 2.5, y: startY - 5, size: 1.2, color: MUTED });
      ctx = drawParagraph(ctx, bullet, {
        size: 9,
        x: MARGIN.x + 12,
        maxWidth: PAGE.width - MARGIN.x * 2 - 12,
        spacingAfter: 2,
      });
    }
    ctx.y -= 6;
  }
  ctx.y -= 4;

  /* ---------------------------------------------------------------- */
  /* Projects                                                         */
  /* ---------------------------------------------------------------- */
  ctx = sectionTitle(ctx, "Selected Projects");
  for (const project of cv.projects) {
    ctx = ensure(ctx, 42);
    ctx.page.drawText(project.name, {
      x: MARGIN.x,
      y: ctx.y - 10,
      size: 9.5,
      font: bold,
      color: INK,
    });
    ctx.y -= 13;
    ctx = drawParagraph(ctx, project.stack, {
      size: 8,
      color: MUTED,
      spacingAfter: 3,
    });
    for (const bullet of project.bullets) {
      ctx.page.drawCircle({ x: MARGIN.x + 2.5, y: ctx.y - 5, size: 1, color: MUTED });
      ctx = drawParagraph(ctx, bullet, {
        size: 9,
        x: MARGIN.x + 12,
        maxWidth: PAGE.width - MARGIN.x * 2 - 12,
        spacingAfter: 2,
      });
    }
    ctx.y -= 5;
  }
  ctx.y -= 4;

  /* ---------------------------------------------------------------- */
  /* Education                                                        */
  /* ---------------------------------------------------------------- */
  ctx = sectionTitle(ctx, "Education & Admission");
  for (const [index, item] of cv.education.entries()) {
    ctx = ensure(ctx, 40);
    if (index > 0) ctx.y -= 3;
    ctx.page.drawText(item.role, {
      x: MARGIN.x,
      y: ctx.y - 9,
      size: 9.5,
      font: bold,
      color: INK,
    });
    rightAligned(ctx, item.period, 8.5, MUTED);
    ctx.y -= 12;
    ctx = drawParagraph(ctx, `${item.org} — ${item.location}`, {
      size: 9,
      color: MUTED,
      spacingAfter: 5,
    });
  }
  ctx.y -= 4;

  /* ---------------------------------------------------------------- */
  /* Skills                                                           */
  /* ---------------------------------------------------------------- */
  ctx = sectionTitle(ctx, "Skills");
  for (const skill of cv.skills) {
    ctx = ensure(ctx, 26);
    ctx.page.drawText(`${skill.label}`, {
      x: MARGIN.x,
      y: ctx.y - 9,
      size: 9,
      font: bold,
      color: INK,
    });
    ctx.y -= 11;
    ctx = drawParagraph(ctx, skill.value, { size: 9, color: MUTED, spacingAfter: 5 });
  }
  ctx.y -= 4;

  /* ---------------------------------------------------------------- */
  /* Certifications & interests                                       */
  /* ---------------------------------------------------------------- */
  ctx = sectionTitle(ctx, "Professional Development");
  for (const item of cv.certifications) {
    ctx = drawParagraph(ctx, `${item.label}: ${item.value}`, {
      size: 9,
      color: MUTED,
      spacingAfter: 3,
    });
  }

  ctx.y -= 8;
  ctx = sectionTitle(ctx, "Areas of Interest");
  ctx = drawParagraph(ctx, cv.interests.join("  ·  "), {
    size: 9,
    color: MUTED,
    spacingAfter: 10,
  });

  ctx.y -= 6;
  ctx = drawParagraph(ctx, cv.note, { size: 7.5, color: MUTED });

  /* ---------------------------------------------------------------- */
  /* Footer on every page                                             */
  /* ---------------------------------------------------------------- */
  const pages = doc.getPages();
  pages.forEach((page, index) => {
    page.drawLine({
      start: { x: MARGIN.x, y: 40 },
      end: { x: PAGE.width - MARGIN.x, y: 40 },
      thickness: 0.5,
      color: RULE,
    });
    page.drawText(`${cv.name} — Curriculum Vitae`, {
      x: MARGIN.x,
      y: 28,
      size: 7,
      font: regular,
      color: MUTED,
    });
    const label = `${index + 1} / ${pages.length}`;
    const width = regular.widthOfTextAtSize(label, 7);
    page.drawText(label, {
      x: PAGE.width - MARGIN.x - width,
      y: 28,
      size: 7,
      font: regular,
      color: MUTED,
    });
  });

  const bytes = await doc.save();
  return new NextResponse(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Confidence-Okwelle-CV.pdf"',
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
