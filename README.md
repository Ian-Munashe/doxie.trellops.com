# 🐾 Doxie

Doxie is a lightweight, high-performance conversion engine designed to turn web-based content into professional-grade documents. While it starts with HTML → PDF, Doxie is built with a modular DNA, aiming to become the ultimate "universal translator" for any text-to-file format.

## ✨ Current Features

- **Precision Rendering**: High-fidelity HTML/CSS to PDF conversion.
- **Developer-First**: Built for speed, ease of integration, and clean API calls.
- **Style Support**: Full support for modern CSS, including Flexbox and Grid.

## 🚀 The Roadmap (Future-Proofing)

Doxie isn't staying in the HTML yard for long. We are actively building support for:

- **Universal Input**: Markdown, JSON/XML, and Plain Text support.
- **Multi-Format Output**: PDF, DOCX, HTML, and eBook (EPUB/MOBI) formats.
- **Templating Engine**: Dynamic data-to-document mapping with Liquid/Handlebars support.

## 🛠️ Beyond the Horizon (Advanced Capabilities)

We're exploring features to make Doxie the most powerful engine in your stack:

- **Security & Privacy**: Native PDF encryption, password protection, and automated PII masking.
- **Workflow Automation**: Direct-to-Cloud uploads (S3, R2, GCS) and Webhook triggers upon completion.
- **AI-Assisted Layouts**: Intelligent content reflow and automated Table of Contents (ToC) generation.
- **Accessibility First**: Automated PDF/UA compliance and screen-reader optimized document structures.
- **Batch Processing**: Optimized high-concurrency engine for handling thousands of conversions per second.
- **Visual Regression**: Built-in tools to ensure document consistency across versions.

---

## 📁 Project Structure

Doxie follows a clean, modular architecture:

```text
src/
├── app/            # Next.js App Router (Layouts, Pages, Global Styles)
├── components/     # Reusable UI components
├── lib/            # Core conversion logic and engine (Modular DNA)
├── stores/         # State management (Zustand)
└── types/          # Global TypeScript definitions
```

## Getting Started

First, run the development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
