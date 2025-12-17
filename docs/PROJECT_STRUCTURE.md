# Project Structure – EasyQR (Clean Client-Only Architecture)

EasyQR is a client-only QR printing application using:

- Next.js 14 App Router  
- TypeScript  
- TailwindCSS  
- shadcn/ui  
- localStorage for history  

There is **no backend**, **no API**, **no database**.

```text
easyqr/
 ├─ app/
 │   ├─ page.tsx               # Main UI (input + list + preview + history)
 │   ├─ print/
 │   │    └─ page.tsx          # Print view (clean layout)
 │   ├─ layout.tsx             # Root layout (theme, fonts)
 │   └─ globals.css            # Global styles (Tailwind)
 │
 ├─ components/
 │   ├─ ui/                    # shadcn/ui components
 │   ├─ InputPanel.tsx         # Add-code UI
 │   ├─ ListPanel.tsx          # QR list UI
 │   ├─ QrCard.tsx             # Single QR item
 │   ├─ QrPreview.tsx          # Large QR preview
 │   └─ HistoryPanel.tsx       # Local history UI
 │
 ├─ hooks/
 │   └─ useQrList.ts           # QR list state + localStorage sync
 │
 ├─ lib/
 │   ├─ qr.ts                  # QR types & helpers
 │   └─ storage.ts             # localStorage load/save helpers
 │
 ├─ styles/
 │   └─ globals.css            # Tailwind entry (imported by app/globals.css)
 │
 ├─ public/
 │   ├─ favicon.ico
 │   └─ logo.svg
 │
 ├─ docs/
 │   ├─ README.md
 │   ├─ PROJECT_STRUCTURE.md
 │   ├─ TECH_STACK.md
 │   ├─ CODING_RULES.md
 │   ├─ UI_GUIDELINES.md
 │   └─ AI_PROMPT_GUIDE.md
 │
 ├─ tailwind.config.js
 ├─ shadcn.json
 ├─ package.json
 └─ tsconfig.json
```

# **Folder Roles**

### `/app`
- Next.js routing.
- `page.tsx`: main screen.
- `print/page.tsx`: print-friendly screen.
- `layout.tsx`: root layout.
- `globals.css`: global styles entry.

---

### `/components`
- All UI components (stateless if possible).
- `ui/`: generated shadcn/ui primitives.
- Other files: feature-specific UI blocks.

---

### `/hooks`
- Custom React hooks that contain logic/state:

- `useQrList.ts` → localStorage + React state + handlers

---

### `/lib`
Business logic & utility functions (not UI):

- `qr.ts` → Types, QR helpers  
- `storage.ts` → History load/save via localStorage  

→ Must contain **no React code**.

---

### `/styles`
Global Tailwind entry.

---

### `/docs`
Project documentation files (MD).

---

### `/public`
Static assets.

---

# **Architectural Principles for EasyQR**
- Client-only (no server code)
- Page files = composition only
- Components = UI only
- `/hooks` = state logic
- `/lib` = non-UI business helpers
- Consistent and predictable structure
- Minimal and clean Next.js layout

---
