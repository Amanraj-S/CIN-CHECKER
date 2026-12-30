---
title: "CIN checker"
source: "https://gemini.google.com/app/b2d3bc989cf2440b"
site: Gemini
messages: 2
tags:
  - ai-chat
  - gemini
---

## User

CIN checker
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.
FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.
Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.
There is one task. It takes about 3 hours. Send everything from the Send your work tab by Wednesday, 30 December at 11:59 pm India time.
The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:
- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)
Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).
How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:
- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long
What to send
1. Live link to the page. It must open for anyone, without signing in.
2. Code repository. A public GitHub link, with all your code pushed.
3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.
The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.
We’d like to hear the story of your project:
- What you built. Open the page and use it, the way a customer would.
- How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- The decisions you made. What did you choose, and why? What did you decide against?
- How you steered the AI. What did you ask for, and where did you have to change its direction?
- What the AI got wrong. Show us a real example.
- How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.
If you read from a script, we can’t take your project forward, because we can’t tell what you understand.
The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.
What we look at
- Does it work? We’ll paste in tricky numbers.
- Is it well designed? Would a first-time visitor understand it and enjoy it?
- How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- Do you understand what you built? Can you explain it simply?


I have been shortlisted to next round this is the project given to me, first explain the project in easy understable manner to me. Listen i need this company and i need to get selected for the next round for sure at any cost so guide me properly i need to crack it.

so, first explain the actual problem given to me in easy understable manner.

## Gemini

You are building a **bulk CIN & LLPIN decoder web app** for **FileSure**—a platform used by Chartered Accountants (CAs), lawyers, and business owners to look up Indian company records.

The twist: **This is not a traditional coding test.** FileSure doesn't care if you write code from scratch. They are testing how well you **use AI as a tool, verify its mistakes, design a clean product, and explain your work.**

---

### 1. What You Are Actually Building
Imagine a CA has a list of 50 company IDs in an Excel sheet and wants to quickly check if they are valid and what kind of companies they are.

You need to build a single, clean, mobile-friendly web page where someone can:
1. **Paste a list of CINs and LLPINs** (one per line) into a text box.
2. **Instantly get a clear breakdown** for every single line:
   * **Valid or Invalid** — and if invalid, **exact** reason why (e.g., *"Too short: 19 characters instead of 21"*, *"Invalid state code 'XX'"*, *"Year 2099 is in the future"*).
   * **Entity Type:** Company (CIN) or Limited Liability Partnership (LLP).
   * **Listing Status:** Listed (`L`) or Unlisted (`U`) *(for Companies)*.
   * **State:** Which Indian state/UT it is registered in (e.g., `MH` = Maharashtra, `TN` = Tamil Nadu).
   * **Year of Incorporation:** e.g., `1973`.
   * **Company Type:** Public (`PLC`), Private (`PTC`), One-Person Company (`OPC`), Government (`GOI`), Foreign (`FTC`), etc.
3. **Handle edge cases gracefully:** What happens if the box is empty? What if they paste 500 lines? What if there are extra spaces, lowercase letters, or blank lines?

---

### 2. How You Are Graded (The Secret to Cracking This)
Look closely at the scoring weights—this tells you exactly where to spend your energy:

| Criteria | Weight | What They Actually Look For |
| :--- | :--- | :--- |
| **AI Steering** | **35%** | **Biggest factor.** Did you give clear prompts? Did you catch AI mistakes and push back, or did you just accept the first output blindly? |
| **System Architecture** | **20%** | Clean code structure, separating validation logic from UI, handling edge cases cleanly, and being able to trace how data flows. |
| **Functionality** | **20%** | Accuracy. They *will* paste tricky, weird, and malformed CINs/LLPINs to try to break your app. |
| **Presentation (Video)** | **15%** | Speaking naturally like an engineer in an interview (no script reading), showing a real mistake the AI made and how you fixed it. |
| **Design** | **10%** | Clean, trustworthy, B2B look (like `filesure.in`). Works great on both phone and laptop, zero instructions needed. |

> **Pro tip for the 35% AI Steering score:** Because they read your full AI chat logs, **treat our conversation like a real engineering session.** Don't just say *"build it."* Ask questions, review what I give you, test edge cases yourself, and tell me when something looks wrong or needs to be structured better.

---

### 3. The 4 Mandatory Deliverables
Your deadline is **Wednesday, December 30 at 11:59 PM IST**. Missing *any* of these four means automatic disqualification:

1. **Live Website Link:** Hosted free (Vercel, Netlify, or GitHub Pages). Must open publicly with no login.
2. **Public GitHub Repository:** All your source code pushed cleanly.
3. **Your Full AI Chats (`ai-chats/` folder):** Export every AI chat you use as **Markdown (`.md`)** files using a browser extension or editor export, put them in an `ai-chats` folder in your repo, *and* include share links. *(Never ask AI to summarize or rewrite the chat.)*
4. **A 5–10 Minute Video:** Camera on, screen shared. Demo the app, trace one example from input to output, explain your decisions, and show **one real thing the AI got wrong and how you caught and fixed it.** Talk naturally—do not read from a script.

<ElicitationsGroup message="Let's tackle this step by step so your architecture and edge cases are airtight:">
  <Elicitation label="Break down the exact MCA CIN & LLPIN rules and edge cases" query="Break down the exact official MCA format rules for 21-character CINs and LLPINs, including all valid state codes, company types, and tricky edge cases we need to validate."/>
  <Elicitation label="Plan the tech stack, folder structure, and UI layout" query="Help me choose the best simple tech stack, clean system architecture, and UI layout for the FileSure CIN checker so it scores high on architecture and design."/>
</ElicitationsGroup>