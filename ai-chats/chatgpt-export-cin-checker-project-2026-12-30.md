---
title: "CIN Checker Project"
source: "https://chatgpt.com/c/6b333eb6-5244-83e8-a4d6-93925931d26f"
site: ChatGPT
messages: 32
tags:
  - ai-chat
  - chatgpt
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

## ChatGPT

Aman, let's approach this strategically. ❤️

We are going to treat this as a **real-world software engineering assignment**, because FileSure is evaluating your ability to think, develop, use AI and solve problems independently.

First, let's understand the problem completely before writing a single line of code.

# 1. What is FileSure?

FileSure is a company that provides official information about Indian companies and Limited Liability Partnerships (LLPs).

For example, if someone wants to know about a company, they can find information such as:

- Company registration details
- Directors
- Financial information
- Incorporation date
- Government filings
- Official MCA documents

Their customers include Chartered Accountants (CAs), lawyers and business owners.

# 2. What is the actual problem given to you?

They want you to build a website called **CIN Checker**.

Imagine a Chartered Accountant has 100 company identification numbers.

Manually checking each number and understanding its details takes time.

Your website should allow that person to paste all 100 numbers at once and instantly understand what each number represents and whether its format is valid.

That's the core problem.

# 3. What is CIN?

**CIN – Corporate Identity Number**

It is a unique 21-character identification number assigned to an Indian incorporated company.

Think of it like your college registration number.

Your registration number identifies you within your university. Similarly, a CIN identifies a company.

The interesting part is that a CIN itself contains meaningful information.

### Example

`L17110MH1973PLC019786`

Let's break it down.

| Part | Meaning | Result |
|---|---|---|
| `L` | Listing status | Listed |
| `17110` | Industry classification code | 17110 |
| `MH` | State code | Maharashtra |
| `1973` | Year of incorporation | 1973 |
| `PLC` | Company type | Public Limited Company |
| `019786` | Registration number | 019786 |

So, by simply reading the identification number, we can extract several company details.

### Listing status

| Code | Meaning |
|---|---|
| L | Listed company |
| U | Unlisted company |

### State codes

| Code | State |
|---|---|
| TN | Tamil Nadu |
| MH | Maharashtra |
| KA | Karnataka |
| DL | Delhi |
| GJ | Gujarat |
| KL | Kerala |
| AP | Andhra Pradesh |

### Company types

| Code | Meaning |
|---|---|
| PLC | Public Limited Company |
| PTC | Private Limited Company |
| OPC | One Person Company |
| GOI | Government of India Company |
| SGC | State Government Company |
| NPL | Not-for-profit company |

These are introductory examples. We will research the complete list, historical codes and exceptions before implementing validation.

# 4. What is LLPIN?

**LLPIN – Limited Liability Partnership Identification Number**

It is an identification number assigned to a Limited Liability Partnership.

Example:

`AAA-1234`

It consists of:

- Three letters
- One hyphen
- Four digits

### Important difference between CIN and LLPIN

| Feature | CIN | LLPIN |
|---|---|---|
| Example | L17110MH1973PLC019786 | AAA-1234 |
| Length | 21 characters | 8 characters |
| Entity | Company | LLP |
| State encoded | Yes | No |
| Incorporation year encoded | Yes | No |
| Listing status encoded | Yes | No |
| Company type encoded | Yes | No |

**This is one important challenge in your assignment.**

You cannot extract the state or incorporation year directly from an LLPIN.

Your application should clearly display **Not encoded in LLPIN** for unavailable information instead of generating incorrect details.

# 5. How should your website work?

Imagine a user opens your website.

### Step 1 — User enters multiple identification numbers

```text
L17110MH1973PLC019786
U72900TN2020PTC123456
AAA-1234
L17110MH1973PLC01978
ABC-123
U72900XX2022PTC123456
```

### Step 2 — User clicks Check IDs

Your application automatically performs the following operations:

- Separates each line.
- Identifies whether it resembles a CIN or LLPIN.
- Checks its format.
- Extracts meaningful information.
- Identifies errors.
- Displays the results.

### Step 3 — Website displays results

**Total IDs — 6 | Valid format — 3 | Invalid — 3**

| Identification number | Status | Entity | Listing | State | Year | Type |
|---|---|---|---|---|---|---|
| L17110MH1973PLC019786 | 🟢 Valid | Company | Listed | Maharashtra | 1973 | Public |
| U72900TN2020PTC123456 | 🟢 Valid | Company | Unlisted | Tamil Nadu | 2020 | Private |
| AAA-1234 | 🟢 Valid | LLP | N/A | — | — | LLP |
| L17110MH1973PLC01978 | 🔴 Invalid | CIN-like | — | — | — | — |
| ABC-123 | 🔴 Invalid | LLPIN-like | — | — | — | — |
| U72900XX2022PTC123456 | 🔴 Invalid | CIN-like | — | — | — | — |

### Step 4 — Explain exactly what is wrong

This is a major requirement.

| Invalid input | Error message |
|---|---|
| `L17110MH1973PLC01978` | CIN must contain 21 characters. Found 20. |
| `ABC-123` | LLPIN must contain exactly four digits after the hyphen. Found three. |
| `U72900XX2022PTC123456` | Unrecognized state code 'XX'. |
| `A17110MH1973PLC019786` | Listing status must be L or U. Found 'A'. |
| `U72900TN2030PTC123456` | Incorporation year cannot be in the future. |
| `U72900TN2020XYZ123456` | Unrecognized company type 'XYZ'. |

A generic **Invalid CIN** message will not be sufficient.

The customer should understand exactly what needs to be corrected.

# 6. Do we need a database or external API?

This is where we need to understand the assignment carefully.

There are two different kinds of validation.

### Format validation

Checking whether the identification number follows the correct structure and applicable rules.

We can perform this using JavaScript or TypeScript.

### Registration verification

Checking whether the company actually exists in government records.

This requires access to an authoritative company registry or external data source.

For example:

`U72900TN2020PTC123456`

This number may follow the correct CIN structure, but we cannot confirm whether a company actually exists with this number just by examining it.

**Based on the assignment, format validation and decoding appear to be the primary requirements.** They haven't explicitly requested live MCA verification.

We should clearly communicate this limitation on our website.

# 7. What should happen behind the website?

```mermaid
flowchart TD
    A[User pastes multiple IDs] --> B[Separate input by lines]
    B --> C[Clean input]
    C --> D{Identify ID format}
    D --> E[CIN Validator]
    D --> F[LLPIN Validator]
    D --> G[Unknown format]
    E --> H{Valid format?}
    F --> H
    H -->|Yes| I[Extract available details]
    H -->|No| J[Generate specific errors]
    G --> J
    I --> K[Display results]
    J --> K
    K --> L[Display summary]
```

This is the basic working architecture of your project.

# 8. What tricky inputs will they test?

They explicitly mentioned that they will paste tricky numbers.

We should prepare for situations such as:

| Test scenario | Expected behaviour |
|---|---|
| Empty input | Show a helpful empty state |
| Only spaces | Prompt the user to enter IDs |
| Lowercase CIN | Normalize intelligently and indicate the change |
| Duplicate IDs | Identify duplicates without losing input rows |
| Extra spaces around IDs | Trim unnecessary spaces |
| Incorrect length | Explain expected and actual length |
| Invalid state code | Highlight the incorrect code |
| Future incorporation year | Explain the year error |
| Missing hyphen in LLPIN | Explain the required format |
| Multiple errors in one CIN | Show all independently detectable errors |
| Random special characters | Handle safely with a clear error |
| Mixed CINs and LLPINs | Process both together |
| 10,000 input lines | Remain responsive |
| Mobile screen | Display readable results |

These are the situations that can differentiate our project from a basic implementation.

# 9. How are they going to evaluate you?

This is the most important part of the entire assignment.

| Evaluation category | Marks |
|---|---:|
| AI Steering | **35** |
| System Architecture | **20** |
| Functionality | **20** |
| Presentation | **15** |
| Design | **10** |
| **Total** | **100** |

## AI Steering — 35 marks

This carries the highest weight.

They want to see:

- How you communicate requirements to AI.
- Whether you research before developing.
- Whether you question AI-generated answers.
- Whether you identify incorrect assumptions.
- How you test AI-generated code.
- How you improve the solution through feedback.
- Whether you understand the final implementation.

For example, suppose AI generates code that extracts Maharashtra from `AAA-1234`.

You should question it:

> How are you extracting the state from an LLPIN when it doesn't contain a state code? Explain the source of this information and correct the implementation.

That demonstrates independent thinking.

We should document genuine mistakes and corrections as they occur during development.

## System Architecture — 20 marks

They want clean, organized and maintainable code.

For example:

- Separate CIN validation logic.
- Separate LLPIN validation logic.
- Separate state and company-type mappings.
- Reusable UI components.
- Independent testing.
- Easy modification during the live interview.

## Functionality — 20 marks

Every feature should work correctly, including edge cases.

## Presentation — 15 marks

You should confidently explain:

- What you built.
- How it works.
- Why you selected your approach.
- What problems you faced.
- How you corrected them.

## Design — 10 marks

The website should look like a professional financial or legal software product.

- Clean typography.
- Professional colours.
- Proper spacing.
- Clear error messages.
- Responsive layout.
- Easy navigation.
- No unnecessary animations.

# 10. What technology should we use?

Considering your experience with AcadSphere and VideoShield, I would initially recommend the following stack.

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Reliable validation logic and type safety |
| Vite | Project setup and development |
| Tailwind CSS | Responsive professional design |
| Lucide React | Consistent icons |
| Vitest | Automated testing |
| GitHub | Source code management |
| Vercel | Free deployment |

We can perform the validation directly in the browser.

This also provides an important privacy benefit because customers' identification numbers can remain on their own devices.

We will finalize the architecture after researching the requirements.

# 11. Additional features to make our project stand out

Once we complete the mandatory requirements, we can consider useful additions.

- CSV export.
- Copy results.
- Filter valid and invalid IDs.
- Duplicate detection.
- Sample input button.
- Clear all button.
- Visual CIN breakdown.
- Error highlighting.
- Summary statistics.
- Privacy information.
- Automated validation tests.

Every additional feature should solve a genuine customer problem.

# 12. What exactly do you need to submit?

| Deliverable | Requirement |
|---|---|
| Live website | Publicly accessible without login |
| GitHub repository | Public repository containing complete source code |
| AI chat links | Original conversations |
| AI chat Markdown files | Full, unedited exports inside `ai-chats` folder |
| Video | Approximately 5 minutes, maximum 10 minutes |
| Camera | Turned on |
| Screen sharing | Required |

**Deadline — 30 December 2026, Wednesday, 11:59 PM IST.**

Without the AI conversations and video, they will not review your project.

Keep this conversation too. It is part of your genuine AI development history. Export it using a browser extension as instructed by FileSure.

# 13. Our development roadmap

We will proceed step by step.

| Phase | Task |
|---|---|
| 1 | Understand the actual problem |
| 2 | Research official CIN and LLPIN formats |
| 3 | Identify validation rules and exceptions |
| 4 | Finalize features and system architecture |
| 5 | Plan professional UI/UX |
| 6 | Set up the project |
| 7 | Develop the validation engine |
| 8 | Develop the frontend |
| 9 | Perform automated and manual testing |
| 10 | Test mobile responsiveness and performance |
| 11 | Prepare README and GitHub repository |
| 12 | Deploy the application |
| 13 | Export original AI conversations |
| 14 | Prepare for the video and live interview |
| 15 | Final submission verification |

---

## 14. The entire project in one simple sentence

**Build a professional website where users can paste multiple Indian company and LLP identification numbers, instantly check their format, understand the information encoded in them and identify exactly what is wrong with incorrect numbers.**

That's your assignment.

---

Aman, one thing I want you to understand. I cannot guarantee selection, but we can maximize your chances through careful research, strong implementation, genuine AI steering and thorough testing.

I will guide you as a senior developer and interviewer throughout this project. I will also explain why we make each important decision so that you can confidently handle the next live coding round yourself.

**Our next step is Phase 2 — Researching the official CIN and LLPIN formats, including hidden validation rules, historical exceptions and tricky cases, before we start coding.**

## User

I have a question what if the company provided a fake CIN number but in correct format how we can handle it?

## ChatGPT

Exactly, Aman! This is an important real-world problem that we should consider while designing our project.

Suppose a fraudulent company provides this CIN:

`U72900TN2020PTC987654`

| Component | Value | Validation |
|---|---|---|
| Listing status | U | ✅ |
| Industry code | 72900 | ✅ Format |
| State | TN | ✅ |
| Incorporation year | 2020 | ✅ |
| Company type | PTC | ✅ |
| Registration number | 987654 | ✅ Format |

Everything appears structurally correct.

But **what if this company doesn't actually exist?**

Our regular format validation cannot detect that.

## How can we solve this?

We can introduce two levels of validation.

### Level 1 — Format validation

Our application checks:

- Character length
- Alphabet and number positions
- State codes
- Incorporation year
- Company type
- Registration number format

This can be performed entirely using TypeScript.

### Level 2 — Company registration verification

We cross-check the CIN against an authoritative database.

The **Ministry of Corporate Affairs (MCA)** provides master data services where users can search companies and LLPs using their identification numbers.[^1][^2]

We could use an authorized company verification API or an official dataset if suitable access is available.

## Proposed working flow

```mermaid
flowchart TD
    A[User enters CIN] --> B[Format validation]
    B --> C{Correct format?}
    C -->|No| D[Invalid format with specific errors]
    C -->|Yes| E[Registry verification]
    E --> F{Verification result}
    F -->|Record found| G[Registered company]
    F -->|No matching record| H[Record not found]
    F -->|Service unavailable| I[Verification unavailable]
```

## How our website could display results

| Scenario | Format | Registry verification |
|---|---|---|
| Genuine registered CIN | 🟢 Valid | 🟢 Record found |
| Fabricated CIN with correct format and no matching record | 🟢 Valid | 🔴 Record not found |
| Incorrect CIN structure | 🔴 Invalid | Not applicable |
| Verification service failure | 🟢 Valid | 🟡 Unavailable |
| Registry lookup not performed | 🟢 Valid | ⚪ Not verified |

We should never automatically declare a company fraudulent simply because a record wasn't found.

## Another important scenario

What if a fake company provides a **genuine CIN belonging to another company?**

For example, imagine a company called ABC Technologies provides Reliance Industries' CIN.

- Format validation — ✅ Passed
- Registry verification — ✅ Record found
- Company name matching — ❌ Failed

To handle this, we would need to compare the claimed company name against the registered company name returned by the registry.

This is another possible enhancement.

## What I recommend for our FileSure project

The assignment primarily asks for CIN decoding and validation. It doesn't explicitly require live registration verification.

We should implement the following:

- ✅ Complete structural validation.
- ✅ Detailed error identification.
- ✅ Business-rule validation.
- ✅ Separate format and verification statuses.
- ✅ **Verify on MCA** button linking to the official portal.
- ✅ Architecture that supports future API integration.
- 🔍 Research whether a reliable, authorized free verification API or government dataset is available.

Until actual registry verification is implemented, our website should display:

> **🟢 Valid format**  
> This CIN follows the expected structure. Company registration has not been verified against MCA records.
>
> **[Verify on MCA ↗]**

## Why this matters for your interview

You have already identified a limitation in the initial proposed solution by questioning whether a correctly formatted CIN is genuinely registered.

This is a meaningful example of **AI steering**, which carries 35 marks in your assessment.

We should retain this discussion in our original AI chat export and carry this requirement forward into our architecture.

[^1]: [मास्टर डेटा सेवाएँ](https://www.mca.gov.in/content/mca/global/hi/mca/master-data/MDS.html?utm_source=chatgpt.com)
[^2]: [## 16. How do I access the important services on new MCA website?](https://www.mca.gov.in/content/dam/mca/documents/WebsiteFAQ.pdf?utm_source=chatgpt.com#page=3)

## User

I have another question If a company was started a month ago and has been issued a CIN, is it possible that it still won't show up on the MCA portal? Or does having a CIN guarantee that the company is definitely visible on MCA? explain about this and how it works.

## ChatGPT

Yes, Aman. **A company can have a genuinely issued CIN and still temporarily fail to appear in an MCA portal search.** However, if a company was incorporated a month ago, we would normally expect its details to be available.

Let's understand how this works.

## 1. How is a CIN generated?

Suppose you are starting a company called **Aman Technologies Private Limited** in Chennai.

The registration process works like this:

```mermaid
flowchart TD
    A[Apply for company incorporation] --> B[Submit documents through MCA]
    B --> C[Registrar verifies documents]
    C --> D{Application approved?}
    D -->|No| E[Correction or rejection]
    D -->|Yes| F[Company officially registered]
    F --> G[Certificate of Incorporation issued with CIN]
    G --> H[Company details available through MCA Master Data]
```

According to **Section 7(3) of the Companies Act, 2013**, the Registrar assigns a unique CIN from the date mentioned in the Certificate of Incorporation, and the CIN is included in that certificate.[^3]

This means a genuinely issued CIN confirms that the company was incorporated.

## 2. Does having a CIN guarantee visibility on MCA?

There is a difference between official registration and public search availability.

| Question | Answer |
|---|---|
| Has the government registered the company if it genuinely issued a CIN? | Yes |
| Should the company appear in MCA Master Data? | Yes, normally |
| Is immediate public visibility guaranteed? | No published guarantee found |
| Can a technical issue prevent a successful search? | Yes |
| Does a missing search result prove the company is fake? | No |
| Should a month-old company normally be visible? | Yes |

I couldn't find an official MCA guarantee specifying exactly how many hours or days public search visibility takes.

## 3. Why might a genuine company not appear?

### Reason 1 — Data synchronization delay

The registration system and public search service may not reflect updates simultaneously.

For example, your college might have officially approved your examination results, but the student portal might not have displayed them yet.

A similar technical delay is possible with registry searches.

### Reason 2 — MCA server issues

The portal may experience:

- Server downtime
- Maintenance
- Request timeouts
- Temporary search failures

### Reason 3 — Incorrect search input

The user might have entered an incorrect character.

For example:

- `0` instead of `O`
- `1` instead of `I`
- An incorrect registration number

### Reason 4 — Outdated third-party database

This is particularly important for our project.

Suppose we download a company registration dataset.

| Event | Date |
|---|---|
| Dataset last updated | 1 November 2026 |
| Company incorporated | 20 November 2026 |
| User checks the CIN | 29 December 2026 |

Even though the company is more than a month old, our dataset will not contain it.

The company could be genuine, but our application could incorrectly reject it if we design the verification logic poorly.

## 4. What if the company is still missing after one month?

We should investigate further instead of assuming a normal delay.

- Check the original Certificate of Incorporation.
- Confirm the exact CIN and registered company name.
- Search directly using MCA Master Data.
- Search using the company name separately.
- Raise a complaint with the MCA helpdesk if the discrepancy continues.

MCA provides an official grievance and service complaint mechanism for incorporation-related issues.[^4]

## 5. How should we handle this in our project?

We should design separate validation and verification statuses.

| Scenario | Format validation | Registry verification |
|---|---|---|
| Correct CIN and matching government record | 🟢 Valid | 🟢 Verified |
| Correct CIN but no matching record | 🟢 Valid | 🟡 Record not found |
| Correct CIN but outdated dataset | 🟢 Valid | 🟡 Unconfirmed |
| Correct CIN but server failure | 🟢 Valid | 🟠 Service unavailable |
| Incorrect CIN structure | 🔴 Invalid | Not checked |
| Correct CIN without registry integration | 🟢 Valid | ⚪ Not verified |

### Example of what our website should display

> **🟢 Valid CIN format**
>
> **🟡 Registration unconfirmed**
>
> No matching company record was found in the available data. This may be due to recent incorporation, outdated records or an incorrect CIN. Please verify directly with MCA.

## 6. One more important technical limitation

Consider this illustrative CIN:

`U72900TN2026PTC123456`

We can extract the incorporation year as **2026**.

But can we determine whether the company was incorporated yesterday, one month ago or six months ago?

**No.** A CIN contains only the incorporation year, not the exact date or month.

We would need registry data to determine the exact incorporation date.

Therefore, we cannot automatically assume that an unmatched CIN belongs to a recently incorporated company.

---

**My recommendation for our project:** We should follow a simple principle.

> A valid format does not prove registration, and a missing registry result does not prove fraud.

This is especially important because our target customers are CAs, lawyers and business owners who may make important decisions based on the information our application displays.

[^3]: [7. Incorporation of company.— (1) There shall be filed with the Registrar within whose jurisdiction the registered office of a company is proposed to be situated, the following documents and information for registration, namely:—](https://www.indiacode.nic.in/bitstream/123456789/15198/1/the_companies_act%2C_2013_no._18_of_2013_date_29.08.2013.pdf?utm_source=chatgpt.com#page=27)
[^4]: [Corporate Seva Kendra](https://www.mca.gov.in/content/mca/global/en/corporate-seva-kendra.html?utm_source=chatgpt.com)

## User

perfect i will note down this points, before starting to the build the project, we need to check whether the how the registry verification gonna work in our project, whether the API is available or not

## ChatGPT

Aman, I researched the available APIs, and I found something particularly relevant to our project.

**FileSure itself provides an official developer API for accessing MCA company records!**

This gives us an interesting opportunity to integrate their own technology into our assignment.

# 1. Available APIs

| Provider | Availability | Cost | Suitability |
|---|---|---|---|
| FileSure API | Available | Free sandbox, paid live access | ⭐ Best fit |
| MCA Government Portal | Available for manual searches | Free public lookup | Good fallback |
| Data.gov.in | Government datasets and APIs | Free access options | Limited by data freshness |
| Cashfree | Available | Commercial | Alternative |
| Surepass | Available | Commercial | Alternative |
| API Setu | Government API platform | Depends on access approval | Specific access needs confirmation |

I couldn't confirm an unrestricted, free official MCA API that supports live verification of arbitrary CINs and LLPINs.

# 2. FileSure API — Our most relevant option

🔗 [FileSure API Platform](https://www.filesure.in/api-platform)

🔗 [FileSure API Documentation](https://api.filesure.in/portal/docs)

FileSure provides developer access to company information through its API, including support for CINs and LLPINs.[^5]

### What information can we retrieve?

- Registered company name
- Company registration details
- Incorporation details
- Company status
- Company type
- Registered address
- Directors
- Capital information
- Charges
- Filing information

### API endpoint

```http
GET https://api.filesure.in/v1/companies/{cin}
```

Example request:

```http
GET https://api.filesure.in/v1/companies/L17110MH1973PLC019786
```

Authentication requires an API key.

### Pricing

| Feature | Cost |
|---|---:|
| Developer account creation | Free to start |
| Sandbox testing | Free for supported sample companies |
| Company master data | ₹5 per successful live call |
| Director profile | ₹5 per successful live call |
| Data freshness check | Free |
| Refresh company record from MCA | ₹1 per call |
| Minimum wallet recharge | ₹500 before GST |
| Failed API requests | Free |

FileSure states that its dataset is refreshed daily against MCA records.[^5]

### Important limitation

The free sandbox is restricted to supported sample companies. We cannot assume that it will verify every random CIN entered by the interviewers.

# 3. What happens if we use the paid API?

Imagine someone pastes 1,000 CINs into our website.

| Successful lookups | API cost |
|---:|---:|
| 1 | ₹5 |
| 10 | ₹50 |
| 100 | ₹500 |
| 1,000 | ₹5,000 |
| 10,000 | ₹50,000 |

Since our website will be publicly accessible without authentication, automatically verifying every submitted number could exhaust our balance very quickly.

Therefore, I would avoid automatically triggering paid API requests for every input.

# 4. Can we use a free government dataset?

Yes, another approach is available.

🔗 [Government Company Master Data](https://data.gov.in/catalog/company-master-data)

The Government of India provides company information containing fields such as:

- CIN
- Company name
- Company status
- Registration date
- Registered state
- Company category
- Company class

However, one official resource I checked contains data only up to **3 November 2023**. Other releases would need to be checked individually for freshness and coverage.[^6][^7]

This creates exactly the problem you identified earlier regarding newly registered companies.

We could use a dated dataset for historical matching, but we cannot treat it as definitive current registry verification.

# 5. How should our project architecture work?

I recommend a hybrid architecture.

```mermaid
flowchart TD
    A[User pastes CINs and LLPINs] --> B[Local validation engine]
    B --> C{Format valid?}
    C -->|No| D[Display detailed errors]
    C -->|Yes| E[Decode available information]
    E --> F[Display instant results]
    F --> G{User requests verification?}
    G -->|No| H[Registration not checked]
    G -->|Yes| I[Backend API]
    I --> J[FileSure API]
    J --> K{Response}
    K -->|Match| L[Show registered details]
    K -->|No match| M[Registration unconfirmed]
    K -->|Service error| N[Verification unavailable]
    M --> O[Manual MCA lookup]
    N --> O
```

### Layer 1 — Local validation

- Completely free.
- No external API dependency.
- Supports bulk input.
- Instant results.
- Detailed error messages.
- Works even if the registry service is unavailable.

### Layer 2 — Optional registry verification

- User explicitly clicks **Verify Registration**.
- Backend calls the authorized API.
- Registered details are retrieved.
- Source and verification time are displayed.
- Duplicate and excessive requests are controlled.

### Layer 3 — Manual verification

If API access is unavailable, provide a **Check on MCA** button and a copy-CIN option.

# 6. Why do we need a backend for API integration?

Suppose we directly place the API key inside our React frontend.

Anyone inspecting the website could potentially retrieve the key and consume our API balance.

Instead, we should use this architecture.

| Component | Technology |
|---|---|
| Frontend | React + TypeScript |
| Design | Tailwind CSS |
| Validation | TypeScript |
| Backend | Vercel Serverless Functions |
| Registry API | FileSure API |
| Secret storage | Server-side environment variables |
| Testing | Vitest |
| Deployment | Vercel |

The API key must never be committed to GitHub or included in the exported AI conversations.

# 7. Should we actually integrate the API?

Let's evaluate our options honestly.

| Feature | Local validation | Free sandbox | Paid live API |
|---|:---:|:---:|:---:|
| Format validation | ✅ | ✅ | ✅ |
| CIN decoding | ✅ | ✅ | ✅ |
| Bulk format checking | ✅ | ✅ | ✅ |
| Actual registry matching | ❌ | Sample records only | ✅ |
| Arbitrary LLP registered details | ❌ | Limited | Supported subject to coverage |
| Zero API cost | ✅ | ✅ | ❌ |
| Suitable for unrestricted public use | ✅ | Limited | Requires safeguards |

# 8. My recommendation for our assignment

Aman, considering the three-hour assignment scope and their evaluation criteria, I recommend we proceed with the following strategy.

### Mandatory implementation

- Complete CIN and LLPIN validation engine.
- Accurate information extraction.
- Detailed field-level error messages.
- Bulk processing.
- Professional responsive UI.
- Automated testing.
- Clear separation between format validation and registration verification.

### Additional implementation

- Explore FileSure's free sandbox.
- Test genuine API responses using supported sample companies.
- Provide optional registry lookup if access and usage terms permit.
- Clearly label sandbox functionality.
- Provide manual MCA verification for unsupported records.
- Keep the architecture ready for production API access.

**I don't recommend spending ₹500 on API credits at this stage.**

We should first determine exactly what their free developer account provides.

# 9. What we need to check next

Before starting development, we should investigate the FileSure developer dashboard.

- Whether student developers can register.
- Whether an API key is issued immediately.
- Which sample CINs are supported.
- Whether the sandbox supports LLPINs.
- What the actual JSON response looks like.
- How unrecognized records are handled.
- Whether public demonstration usage is permitted.
- Whether any complimentary live credits are available.

**Research status — API availability and published pricing confirmed. Actual authenticated API responses have not yet been tested.**

Our next step should be exploring the [FileSure API Platform](https://www.filesure.in/api-platform) and testing its free sandbox before finalizing our architecture.

Using FileSure's own API could be a valuable addition to the assignment, provided we integrate it responsibly and keep the core checker fully functional independently.

[^5]: [MCA Data API for developers](https://www.filesure.in/api-platform?utm_source=chatgpt.com)
[^6]: [Company Master Data](https://data.gov.in/catalog/company-master-data?utm_source=chatgpt.com)
[^7]: [Registrars of Companies (RoC)-wise Company Master Data](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data?utm_source=chatgpt.com)

## User

perfect Let's start building the project using codex first give me a plan and a structure to build the project we are gonna use filesure sandbox free API and always make sure that the UI need to be clear and user-friendly manner, ensure the security of website and the reponse time need to faster, the project need to be deployment ready project very important 3 factor (UI need to user-friendly, high-secured, fast reponse time).

## ChatGPT

Aman, let's start building this professionally. We'll use **Codex as our development agent**, and we'll approach the project phase by phase, reviewing and testing each implementation before moving forward.

Our three non-negotiable priorities are:

- **User-friendly UI** — Simple, professional and easy to understand.
- **High security** — Secure API handling, input validation and data privacy.
- **Fast response time** — Instant local validation with independent registry lookups.

We'll also make sure the project is deployment-ready and easy for you to modify during the live interview.

# 1. Project overview

| Property | Decision |
|---|---|
| Project name | CIN Checker |
| Target audience | CAs, lawyers and business owners |
| Application type | Responsive web application |
| Architecture | Frontend with serverless backend |
| Validation | Local rule-based validation |
| Registry integration | FileSure Free Sandbox API |
| Database | Not required |
| Authentication | Not required |
| Deployment | Vercel |
| Repository | Public GitHub repository |
| Design approach | Professional financial SaaS application |

## Important sandbox limitation

I rechecked FileSure's official documentation. Its free test keys work with a **fixed set of sample CINs and DINs**. Free LLPIN coverage has not been confirmed.[^8]

Therefore:

- Every CIN and LLPIN will receive local format validation.
- Supported sample records can receive sandbox registry lookups.
- Unsupported records will clearly indicate sandbox limitations.
- We will never display fabricated registry information.
- We will never claim live MCA verification.

# 2. Technology stack

Considering your existing React and TypeScript experience, I recommend the following.

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type-safe application logic |
| Vite | Lightweight development and production build |
| Tailwind CSS | Responsive styling |
| Lucide React | Professional icons |
| Zod | API request and response validation |
| Vercel Functions | Secure serverless backend |
| FileSure Sandbox API | Registry lookup demonstration |
| Vitest | Unit testing |
| React Testing Library | Component testing |
| Playwright | End-to-end browser testing |
| ESLint + Prettier | Code quality and consistency |
| GitHub Actions | Automated testing and build checks |
| Vercel | Production deployment |

We don't need MongoDB, Express servers or user authentication for this assignment.

# 3. System architecture

```mermaid
flowchart TD
    A[User opens CIN Checker] --> B[Paste CINs and LLPINs]
    B --> C[Check IDs]
    C --> D[Input preprocessing]
    D --> E[Identification and validation engine]
    E --> F[CIN validator]
    E --> G[LLPIN validator]
    E --> H[Unknown format handler]
    F --> I[Results engine]
    G --> I
    H --> I
    I --> J[Results dashboard]
    J --> K[Filter and export]
    J --> L[Check registry]
    L --> M[Secure Vercel function]
    M --> N[Request validation and rate limiting]
    N --> O[FileSure Sandbox API]
    O --> P[Validate API response]
    P --> Q[Display sandbox record]
```

### Why this architecture?

The application has two independent operations.

**Operation 1 — Check IDs**

- Runs entirely in the browser.
- Requires no API calls.
- Processes bulk input.
- Returns detailed validation results.
- Remains functional during API outages.

**Operation 2 — Check Registry**

- Runs only when the user explicitly requests it.
- Uses the secure backend.
- Retrieves supported sandbox records.
- Displays registration information separately.
- Handles unavailable services gracefully.

This separation protects all three of our main priorities.

# 4. UI/UX design plan

We should design this like a professional tool that could belong on FileSure's website.

## Design direction

| Element | Design decision |
|---|---|
| Background | Light grey / off-white |
| Primary colour | Deep navy blue |
| Action colour | Professional blue |
| Valid result | Green |
| Invalid result | Red |
| Warning | Amber |
| Typography | Inter or Geist |
| Cards | White with subtle borders |
| Corners | 10–14px rounded corners |
| Icons | Consistent Lucide icons |
| Animation | Minimal functional transitions |
| Theme | Clean light theme |

We will avoid excessive gradients, unnecessary animations, oversized headings and decorative elements.

## Section 1 — Header

- Application logo and CIN Checker name.
- How it works.
- Privacy information.
- Minimal navigation.

## Section 2 — Input area

**Check CINs and LLPINs**

*Validate company and LLP identification numbers in bulk.*

A large text area with example placeholders.

```text
L17110MH1973PLC019786
U72900TN2020PTC123456
AAA-1234
```

Available actions:

- **Check IDs**
- Try sample data
- Clear input

Additional information:

- Number of entered IDs.
- Input limit.
- Privacy message explaining local validation.

The primary button should be clearly visible immediately when the website opens.

## Section 3 — Results summary

After checking the IDs, display a compact summary.

| Total IDs | Valid format | Invalid | Duplicates |
|---:|---:|---:|---:|
| 100 | 82 | 18 | 6 |

Duplicates will be reported separately because a duplicate can also have a valid or invalid format.

## Section 4 — Results table

| Identification number | Format | Entity | Listing | State | Year | Type |
|---|---|---|---|---|---|---|
| L17110MH1973PLC019786 | 🟢 Valid | Company | Listed | Maharashtra | 1973 | Public |
| AAA-1234 | 🟢 Valid | LLP | N/A | — | — | LLP |
| ABC-123 | 🔴 Invalid | LLPIN-like | — | — | — | — |

Every row will support an expandable detail view.

Available features:

- Search results.
- Filter all, valid or invalid.
- Filter companies and LLPs.
- Copy individual IDs.
- Download CSV.
- Expand validation details.
- Check registry where supported.

## Section 5 — Detailed CIN breakdown

When the user selects a CIN, they should understand how the information was extracted.

### `L17110MH1973PLC019786`

| Segment | Description | Decoded value |
|---|---|---|
| `L` | Listing status | Listed |
| `17110` | Industry code | 17110 |
| `MH` | State | Maharashtra |
| `1973` | Incorporation year | 1973 |
| `PLC` | Company type | Public Limited Company |
| `019786` | Registration number | 019786 |

We can visually highlight each segment using subtle colours.

This will make our application useful even for someone who doesn't understand the CIN structure.

## Section 6 — Error handling

Instead of displaying only "Invalid CIN", we should explain the problem precisely.

For example:

`A72900XX2030XYZ123456`

**Invalid CIN — 4 issues detected**

- Position 1 — Expected L or U. Received A.
- Positions 7–8 — Unrecognized state code XX.
- Positions 9–12 — Incorporation year cannot be in the future.
- Positions 13–15 — Unrecognized company type XYZ.

Historical or uncertain codes should receive an appropriate warning where our research does not support definitive rejection.

## Section 7 — Registry lookup

The registry section will be visually separate from format validation.

For a supported sample record, it can display:

- Registered company name.
- Registration status.
- Incorporation date.
- Registered state.
- Company classification.
- Data source.
- Lookup time.

It will carry a visible **FileSure Sandbox** label.

For unsupported IDs:

> **Registry lookup unavailable**
>
> This identification number is outside the available FileSure sandbox sample set. Its format has been checked successfully.

We will provide an official MCA lookup link as an alternative.

# 5. Mobile responsiveness

This is a major design requirement because the reviewers will check both mobile and laptop layouts.

| Desktop | Mobile |
|---|---|
| Full results table | Individual result cards |
| Horizontal summary | Two-column summary |
| Multiple action buttons | Stacked or grouped actions |
| Expandable table rows | Expandable cards |
| Wide input area | Full-width input area |
| Inline filters | Compact filter controls |

Additional requirements:

- No page-level horizontal scrolling.
- Comfortable touch targets.
- Readable identification numbers.
- Keyboard accessibility.
- Visible focus indicators.
- Errors communicated through text and icons alongside colour.
- Support for reduced-motion preferences.

# 6. Project folder structure

We will follow a modular architecture so that each part has a clear responsibility.

```text
cin-checker/
│
├── api/
│   └── registry.ts
│
├── server/
│   ├── filesureClient.ts
│   ├── rateLimit.ts
│   ├── registrySchema.ts
│   └── config.ts
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   ├── checker/
│   │   │   ├── InputPanel.tsx
│   │   │   ├── SampleInput.tsx
│   │   │   └── InputActions.tsx
│   │   │
│   │   ├── results/
│   │   │   ├── SummaryCards.tsx
│   │   │   ├── ResultsTable.tsx
│   │   │   ├── ResultCard.tsx
│   │   │   ├── ResultFilters.tsx
│   │   │   ├── CINBreakdown.tsx
│   │   │   └── ErrorDetails.tsx
│   │   │
│   │   ├── registry/
│   │   │   ├── RegistryButton.tsx
│   │   │   └── RegistryDetails.tsx
│   │   │
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Badge.tsx
│   │       └── EmptyState.tsx
│   │
│   ├── hooks/
│   │   ├── useValidation.ts
│   │   └── useRegistry.ts
│   │
│   ├── services/
│   │   └── registryService.ts
│   │
│   ├── utils/
│   │   ├── csvExport.ts
│   │   └── resultFilters.ts
│   │
│   ├── styles/
│   │   └── globals.css
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── shared/
│   ├── validation/
│   │   ├── validateCIN.ts
│   │   ├── validateLLPIN.ts
│   │   ├── identifyEntity.ts
│   │   ├── normalizeInput.ts
│   │   └── validateBatch.ts
│   │
│   ├── data/
│   │   ├── stateCodes.ts
│   │   ├── companyTypes.ts
│   │   └── industryCodes.ts
│   │
│   └── types/
│       ├── validation.ts
│       └── registry.ts
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── docs/
│   ├── research.md
│   ├── architecture.md
│   └── testing.md
│
├── ai-chats/
│
├── public/
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── .env.example
├── .gitignore
├── AGENTS.md
├── README.md
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vercel.json
└── index.html
```

This is our proposed structure. We will create files as their responsibilities become necessary, keeping the application manageable.

### Why a `shared` folder?

Both the frontend and backend can use the same validation rules.

For example, if someone bypasses the frontend and directly sends a request to our backend, the backend independently validates the submitted ID.

### Why an `AGENTS.md` file?

This file will provide persistent project instructions to Codex.

It will contain our:

- Coding standards.
- UI guidelines.
- Security requirements.
- Performance requirements.
- Testing expectations.
- Sandbox restrictions.
- Instructions against introducing fabricated data.

This will help maintain consistency throughout development.

# 7. Security implementation plan

Security will be included from the beginning.

| Security requirement | Implementation |
|---|---|
| API key protection | Server-side environment variables |
| Unauthorized API usage | Rate limiting and sample allowlist |
| Invalid requests | Server-side Zod validation |
| Cross-site scripting | Safe React text rendering |
| Malicious input | Strict input handling and size limits |
| CSV formula injection | Escape potentially executable spreadsheet values |
| API abuse | Request throttling and concurrency limits |
| Sensitive information | No raw input or secret logging |
| API failure | Sanitized error responses |
| Network security | HTTPS |
| Browser security | Content Security Policy and security headers |
| Dependency security | Dependency auditing |
| Accidental paid API usage | Reject live keys in sandbox mode |

OWASP recommends API request limits, method restrictions and appropriate HTTP error responses. Vercel supports server-side secret configuration for functions.[^9][^10]

### Environment variables

```env
FILESURE_API_KEY=
REGISTRY_MODE=sandbox
```

These will be configured securely outside the public source code.

**Never paste your actual API key into Codex prompts, ChatGPT conversations, GitHub or screenshots.** Your full AI chats will eventually be shared with the company.

### Privacy principle

- Pasted lists remain inside the browser.
- No permanent storage of user input.
- No unnecessary tracking.
- Only the selected supported ID is sent for registry lookup.
- Only required registry fields are returned to the browser.

# 8. Performance optimization plan

Our application should remain responsive even when someone pastes thousands of identification numbers.

## Performance targets

| Operation | Target |
|---|---:|
| Validate 100 IDs | Under 50 ms |
| Validate 1,000 IDs | Under 150 ms |
| Validate 10,000 IDs | Under 1 second on a reference laptop |
| Largest Contentful Paint | Under 2.5 seconds |
| Lighthouse performance | 90+ |
| Lighthouse accessibility | 95+ |
| Registry request timeout | 5 seconds |

These are engineering targets that we will benchmark, not guaranteed results.

### Optimization techniques

- Single-pass batch processing.
- Efficient state and company-code lookups.
- `Set` for duplicate detection.
- Pagination or virtualized result rendering.
- Memoized filtering.
- Lightweight dependencies.
- No external API calls during format validation.
- Cancel outdated registry requests.
- Prevent duplicate registry requests.
- Load optional functionality only when required.
- Move large validation workloads to a Web Worker if benchmarks justify it.

### Handling very long input

If the user enters 10,000 records:

- Process all supported records.
- Preserve original line numbers.
- Avoid rendering 10,000 rows simultaneously.
- Display paginated results.
- Allow exporting the complete processed list.
- Communicate any input limit before processing.
- Never silently truncate records.

# 9. Testing strategy

We will test the application as if we are the FileSure evaluation team.

| ID | Test scenario | Expected behaviour |
|---|---|---|
| TC-01 | Valid listed CIN | Correctly decoded |
| TC-02 | Valid unlisted CIN | Correctly decoded |
| TC-03 | Valid LLPIN | Correct entity classification |
| TC-04 | Empty input | Helpful empty state |
| TC-05 | Incorrect CIN length | Exact length error |
| TC-06 | Invalid listing code | Specific error |
| TC-07 | Invalid state code | Specific error or appropriate warning |
| TC-08 | Future year | Specific error |
| TC-09 | Invalid company type | Appropriate diagnostic |
| TC-10 | Missing LLPIN hyphen | Specific error |
| TC-11 | Lowercase input | Normalize and disclose |
| TC-12 | Extra whitespace | Trim safely |
| TC-13 | Duplicate records | Identify duplicates |
| TC-14 | Multiple errors | Display independent errors |
| TC-15 | Mixed CIN and LLPIN | Process correctly |
| TC-16 | HTML input | Render safely |
| TC-17 | 10,000 records | Remain responsive |
| TC-18 | Supported sandbox CIN | Display actual sandbox response |
| TC-19 | Unsupported sandbox ID | Explain limitation |
| TC-20 | API timeout | Preserve local results |
| TC-21 | API rate limit | Display appropriate message |
| TC-22 | Missing API key | Core checker remains functional |
| TC-23 | Mobile display | No layout overflow |
| TC-24 | CSV export | Correct and safe exported values |
| TC-25 | Keyboard navigation | All controls accessible |
| TC-26 | Historical CIN codes | Follow researched rules |
| TC-27 | Repeated registry clicks | Prevent redundant requests |
| TC-28 | Live API key configured accidentally | Reject configuration |
| TC-29 | Registration number with leading zeros | Preserve leading zeros |
| TC-30 | Blank lines between records | Preserve original line references |

We will expand these into automated tests as we finalize the validation rules.

# 10. Development roadmap

Since FileSure estimates approximately three hours for the assignment, we should prioritize the core requirements.

| Phase | Task | Estimated time |
|---|---|---:|
| 1 | Research validation rules and sandbox contract | 20 min |
| 2 | Project setup and architecture | 10 min |
| 3 | Validation engine and unit tests | 35 min |
| 4 | Professional responsive UI | 40 min |
| 5 | FileSure sandbox integration | 25 min |
| 6 | Security and performance improvements | 15 min |
| 7 | End-to-end testing and corrections | 20 min |
| 8 | Deployment and documentation | 15 min |
| | **Total estimated development time** | **180 min** |

Video preparation and original chat exports will be handled separately. Actual development time will depend on testing and API access.

# 11. GitHub and deployment strategy

We should maintain meaningful commits throughout development.

```text
chore: initialize React TypeScript project
docs: document CIN and LLPIN validation rules
feat: implement identification validation engine
test: add validation edge cases
feat: build responsive checker interface
feat: add detailed results and CSV export
feat: integrate FileSure sandbox lookup
security: protect registry endpoint
perf: optimize bulk validation
test: add end-to-end coverage
docs: complete deployment instructions
```

Before deployment, we will run:

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
npm audit
```

We will also check the deployed website in a signed-out browser.

# 12. How we will use Codex

Remember that **AI steering carries 35 marks**, the highest assessment category.

We should work through deliberate development stages. For every phase, we will:

1. Give Codex clear requirements and constraints.
2. Review the proposed implementation.
3. Inspect the generated code.
4. Run automated and manual tests.
5. Identify actual mistakes or missing cases.
6. Correct them and verify the results.
7. Commit the completed phase.

We won't manufacture AI mistakes for the assessment. We will preserve genuine conversations, decisions and corrections.

---

# 13. First prompt for Codex — Research and architecture

This is the first prompt I recommend using in Codex.

```text
Act as a senior full-stack engineer working on a production-ready
CIN and LLPIN checker for a FileSure recruitment assignment.

The application is intended for Chartered Accountants, lawyers
and business owners in India.

Users should be able to paste multiple CINs and LLPINs, one per
line, and receive accurate format validation, detailed errors,
entity classification and all information genuinely encoded
within each identification number.

The three primary engineering priorities are:

1. Clear, professional and user-friendly responsive UI.
2. Strong security and user privacy.
3. Fast response times, including large batch processing.

We have selected the following technology stack:

- React
- TypeScript with strict mode
- Vite
- Tailwind CSS
- Lucide React
- Vercel Serverless Functions
- FileSure Free Sandbox API
- Zod
- Vitest
- React Testing Library
- Playwright

The application must be deployment-ready for Vercel and
maintainable enough to modify during a live technical interview.

Before implementing the application, complete the research
and architecture phase.

Research requirements:

1. Research Indian CIN and LLPIN formats using authoritative
   sources, prioritizing MCA and government documentation.

2. Identify the meaning and constraints of every CIN segment.

3. Research current and historical state codes, company type
   codes, industry classification codes and valid exceptions.

4. Identify which rules can be enforced strictly and which
   should produce warnings because of uncertainty or
   historical exceptions.

5. Research FileSure's official developer API documentation,
   including authentication, sample identifiers, sandbox
   limitations, response schemas, pricing and error handling.

6. Clearly distinguish format validation from registry
   verification.

7. Do not infer state, incorporation year or listing status
   from an LLPIN when the information is not encoded.

8. Do not assume that a correctly formatted CIN belongs to
   a registered company.

9. Never classify a company as fraudulent simply because a
   registry lookup returns no matching record.

Architecture requirements:

- All structural validation must run locally in the browser.
- Registry lookup must be an independent optional action.
- Use only the FileSure free sandbox.
- Never expose API credentials to the frontend.
- Prevent accidental usage of paid live API keys.
- Validate all server-side requests and external responses.
- Keep validation rules independent of React components.
- Support duplicate detection and original line numbers.
- Design for large input lists without freezing the UI.
- Avoid unnecessary databases and dependencies.
- Keep the project functional when the API is unavailable.
- Do not fabricate registry data or API responses for the UI.

For this phase, produce:

1. A research document with source URLs.
2. A proposed modular folder structure.
3. A validation rule specification.
4. A system architecture document.
5. A security and performance checklist.
6. A list of unresolved questions and assumptions.
7. An initial automated testing strategy.
8. An AGENTS.md file containing persistent project guidelines.

Do not implement the application UI or validation engine yet.
Do not install unnecessary dependencies.
Do not invent undocumented validation rules.

Show me the research findings, source references,
architectural decisions and unresolved issues for review
before proceeding to implementation.
```

---

**My recommendation is to begin with this research phase.** The most important technical challenge in this assignment is accurate validation, especially when dealing with historical company identifiers and unusual but legitimate codes.

Once that foundation is established, we can build a polished interface and integrate the FileSure sandbox without compromising accuracy, security or speed.

[^8]: [MCA Data API for developers](https://www.filesure.in/api-platform?utm_source=chatgpt.com)
[^9]: [REST Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html?utm_source=chatgpt.com)
[^10]: [Environment variables](https://vercel.com/docs/environment-variables?utm_source=chatgpt.com)

## User

i have question what is Zod (API request and response validation) In short say it

## ChatGPT

**Zod** is a TypeScript library that checks whether incoming and outgoing data follows the expected structure.

### Example in our project

Our backend expects:

```json
{
  "cin": "L17110MH1973PLC019786"
}
```

But someone sends:

```json
{
  "cin": 12345
}
```

Zod rejects it because the CIN must be a string.

### Why are we using Zod?

- **Request validation:** Prevents invalid input from reaching the FileSure API.
- **Response validation:** Checks whether FileSure returns the expected data structure.
- **Security:** Helps reject malformed data.
- **Reliability:** Helps prevent unexpected application crashes.

**In simple words, Zod acts like a security guard that checks data before allowing it into our application.**

## User

i need the UI in color combination of purple and white use the color combination which the filesure company website uses accordingly update the prompt so i give it to codex agent and we will proceed our project in codex module by module.

## ChatGPT

Perfect, Aman. We'll follow a **purple-and-white design inspired by FileSure's existing website**, so our application feels consistent with their product ecosystem.

We'll develop the project module by module in Codex, reviewing each module before proceeding.

# 1. Final UI colour combination

Reference website — [FileSure](https://www.filesure.in/)

The following is our proposed palette. The exact brand hex codes still need to be verified from FileSure's website styles.

| Purpose | Colour | Hex code |
|---|---|---|
| Primary | Royal purple | `#6D28D9` |
| Primary hover | Deep purple | `#5B21B6` |
| Secondary | Violet | `#8B5CF6` |
| Light purple | Lavender | `#F5F3FF` |
| Background | Off-white | `#FAFAFC` |
| Cards | White | `#FFFFFF` |
| Primary text | Dark charcoal | `#18181B` |
| Secondary text | Slate grey | `#64748B` |
| Borders | Light grey | `#E5E7EB` |
| Success | Green | `#15803D` |
| Error | Red | `#B91C1C` |
| Warning | Amber | `#B45309` |

### Design philosophy

- Predominantly white interface with purple accents.
- Purple primary action buttons.
- Subtle lavender backgrounds.
- Clean typography and generous spacing.
- Minimal shadows and professional borders.
- No unnecessary gradients or distracting animations.
- Professional financial software appearance.

# 2. Module-wise development plan

| Module | Description | Status |
|---|---|---|
| 01 | Research, requirements and architecture | Next |
| 02 | Project setup and design system | Pending |
| 03 | CIN and LLPIN validation engine | Pending |
| 04 | Validation engine unit testing | Pending |
| 05 | Homepage and input interface | Pending |
| 06 | Results dashboard and error handling | Pending |
| 07 | FileSure Sandbox API integration | Pending |
| 08 | Search, filters, duplicates and CSV export | Pending |
| 09 | Security review and performance optimization | Pending |
| 10 | Responsive design and accessibility testing | Pending |
| 11 | End-to-end testing and bug fixing | Pending |
| 12 | Documentation and deployment | Pending |

# 3. Updated master prompt for Codex

**Copy and paste the following prompt into a new Codex project.**

```text
Act as a senior full-stack software engineer, UI/UX designer
and security-conscious system architect.

We are building a production-ready CIN and LLPIN Checker
as part of a recruitment assignment for FileSure India.

Official reference website:
https://www.filesure.in/

Official API platform:
https://www.filesure.in/api-platform

API documentation:
https://api.filesure.in/portal/docs

==================================================
1. PROJECT OBJECTIVE
==================================================

Build a professional web application where users can paste
multiple Indian Corporate Identity Numbers (CINs) and Limited
Liability Partnership Identification Numbers (LLPINs),
one per line.

The application must identify:

- Whether the identification number has a valid format.
- Exactly what is wrong when it is invalid.
- Whether the entity is a company or LLP.
- Listed or unlisted status where encoded.
- State of registration where encoded.
- Year of incorporation where encoded.
- Company type.
- Registration number.
- Industry classification code where applicable.

The target audience includes Chartered Accountants,
lawyers, financial professionals and business owners.

The product should feel ready to be integrated into
FileSure's existing website.

==================================================
2. THREE NON-NEGOTIABLE PRIORITIES
==================================================

1. USER-FRIENDLY UI

The application must be intuitive, professional,
accessible, responsive and understandable without
requiring instructions.

2. HIGH SECURITY

Protect API credentials, validate all external inputs,
handle untrusted data safely and follow secure
development practices.

3. FAST RESPONSE TIME

Local validation must be independent of network requests.
Optimize bulk processing, rendering and API operations.

Every architectural decision must consider these three
priorities.

==================================================
3. UI/UX AND BRAND REQUIREMENTS
==================================================

Use FileSure's official website as the visual reference.

https://www.filesure.in/

Inspect the existing website's visual design, typography,
colour palette, buttons, spacing, borders and components
if browser access is available.

The application must follow a PURPLE AND WHITE colour
combination inspired by FileSure.

Use the following provisional design tokens:

Primary Purple:       #6D28D9
Primary Hover:        #5B21B6
Secondary Violet:     #8B5CF6
Light Lavender:       #F5F3FF
Page Background:      #FAFAFC
Card Background:      #FFFFFF
Primary Text:         #18181B
Secondary Text:       #64748B
Border:               #E5E7EB
Success:              #15803D
Error:                #B91C1C
Warning:              #B45309

Verify the actual FileSure brand colours from publicly
available website styles where possible.

If verified values differ, document the differences
and recommend appropriate accessible design tokens.

Do not claim that unverified colours are official.

DESIGN GUIDELINES:

- White-dominant interface with purple accents.
- Professional financial SaaS appearance.
- Use Inter, Geist or the verified FileSure typography.
- Consistent spacing system.
- Clear visual hierarchy.
- Subtle borders and minimal shadows.
- Rounded corners between 10px and 14px.
- Purple primary buttons.
- Neutral secondary buttons.
- Clear hover, focus, loading and disabled states.
- Consistent Lucide icons.
- Accessible colour contrast meeting WCAG AA.
- Meaningful and minimal transitions.
- Comfortable mobile touch targets.
- No unnecessary gradients.
- No glassmorphism.
- No excessive animations.
- No oversized decorative hero sections.
- No excessive cards or visual clutter.
- No emojis as interface icons.
- No generic AI-generated dashboard appearance.
- No copied proprietary assets or false endorsement.

All colours, spacing and typography should be controlled
through reusable design tokens.

==================================================
4. TECHNOLOGY STACK
==================================================

Frontend:
- React
- TypeScript with strict mode
- Vite
- Tailwind CSS
- Lucide React

Backend:
- Vercel Serverless Functions
- TypeScript
- Zod

External integration:
- FileSure FREE Sandbox API only

Testing:
- Vitest
- React Testing Library
- Playwright

Code quality:
- ESLint
- Prettier
- GitHub Actions

Deployment:
- Vercel

Avoid unnecessary dependencies, databases,
authentication systems and overengineering.

==================================================
5. APPLICATION WORKFLOW
==================================================

The application must support two independent actions.

ACTION 1: CHECK IDs

- Accept multiple CINs and LLPINs.
- Process one identification number per line.
- Validate entirely within the browser.
- Decode available information.
- Display detailed validation errors.
- Preserve original input and line numbers.
- Support mixed CIN and LLPIN input.
- Handle blank lines and duplicate entries.
- Normalize lowercase and surrounding whitespace
  transparently.
- Do not silently correct invalid identification numbers.

ACTION 2: CHECK REGISTRY

- Available after successful format validation where
  sandbox coverage permits.
- Trigger only through explicit user interaction.
- Use a secure serverless backend.
- Use FileSure's free sandbox API.
- Display genuine sandbox responses.
- Clearly label sandbox results.
- Keep registry results separate from format validation.
- Handle unsupported identifiers honestly.
- Provide an official MCA lookup alternative.
- Never automatically submit the entire user input
  to an external service.

==================================================
6. VALIDATION REQUIREMENTS
==================================================

Research the complete Indian CIN and LLPIN specification
before implementing validation.

Research:

- Listing status codes.
- Industry classification codes.
- Current and historical state and ROC codes.
- Incorporation year rules.
- Company type codes.
- Registration number rules.
- Historical exceptions.
- LLPIN structure and exceptions.

Use authoritative sources, prioritizing MCA,
government publications and official documentation.

Do not depend only on a single regular expression.

Use modular validation rules capable of returning
specific, independent error messages.

Identify which checks are:

- Strict structural errors.
- Semantic errors supported by authoritative rules.
- Warnings for uncertain or historical cases.

Do not reject legitimate historical identifiers merely
because a code is absent from a modern mapping.

Do not invent missing information.

An LLPIN does not directly encode state, incorporation
year or listing status. Display appropriate unavailable
or not-applicable labels.

A correctly formatted CIN does not establish that a
company is registered.

A missing registry record does not establish fraud.

==================================================
7. SECURITY REQUIREMENTS
==================================================

- Never expose API keys in frontend code.
- Store secrets in server-side environment variables.
- Never use a VITE_ prefix for secret credentials.
- Include .env.example with placeholders only.
- Exclude secret files from Git.
- Use sandbox keys only.
- Reject paid live API keys in sandbox mode.
- Validate backend requests using Zod.
- Validate external API responses using Zod.
- Implement appropriate server-side rate limiting.
- Apply request size and concurrency limits.
- Use fixed authorized API destinations.
- Prevent unsafe HTML rendering.
- Protect against CSV formula injection.
- Implement appropriate browser security headers.
- Configure a suitable Content Security Policy.
- Avoid exposing stack traces.
- Sanitize error responses.
- Do not log API keys or raw user input.
- Avoid unnecessary data storage.
- Audit dependencies before deployment.

Do not claim complete security without testing.

==================================================
8. PERFORMANCE REQUIREMENTS
==================================================

Design for the following performance targets:

- 100 IDs validated within 50ms.
- 1,000 IDs validated within 150ms.
- 10,000 IDs validated within 1 second on a
  documented reference laptop.
- Lighthouse performance score of 90 or above.
- Lighthouse accessibility score of 95 or above.
- Registry timeout of approximately 5 seconds.

These are targets that must be benchmarked.

Use:

- Efficient linear-time processing.
- Set and Map where appropriate.
- Duplicate detection.
- Pagination or virtualization for large results.
- Controlled rendering.
- Request cancellation.
- Prevention of duplicate API calls.
- Lightweight dependencies.

Introduce Web Workers only if performance measurements
justify them.

Never silently truncate user input.

==================================================
9. EXPECTED UI COMPONENTS
==================================================

Plan for the following components:

- Professional minimal header.
- CIN and LLPIN input panel.
- Try sample data action.
- Check IDs primary button.
- Clear input button.
- Input line count.
- Privacy information.
- Results summary.
- Valid and invalid status indicators.
- Duplicate indicators.
- Search and filters.
- Desktop results table.
- Mobile result cards.
- Expandable CIN breakdown.
- Detailed error explanations.
- Individual copy action.
- CSV export.
- Optional sandbox registry lookup.
- Loading, empty and error states.
- Minimal footer.

Avoid displaying unnecessary components before the
user performs their first validation.

==================================================
10. ARCHITECTURE REQUIREMENTS
==================================================

Use a modular and maintainable project structure.

Separate:

- UI components.
- Validation engine.
- Business rules.
- Reference data mappings.
- Shared TypeScript types.
- API integration.
- Server-side configuration.
- Security controls.
- Utility functions.
- Automated tests.
- Documentation.

Keep validation logic independent of React components.

Reuse appropriate validation rules between frontend
and backend.

Avoid oversized components, duplicated logic and
unnecessary abstraction.

The project must be easy to understand and modify
during a live technical interview.

==================================================
11. DEVELOPMENT WORKFLOW
==================================================

We will develop the application MODULE BY MODULE.

Module 01: Research, requirements and architecture.
Module 02: Project setup and design system.
Module 03: CIN and LLPIN validation engine.
Module 04: Validation engine unit testing.
Module 05: Homepage and input interface.
Module 06: Results dashboard and error handling.
Module 07: FileSure Sandbox API integration.
Module 08: Search, filters, duplicates and CSV export.
Module 09: Security and performance review.
Module 10: Responsive design and accessibility testing.
Module 11: End-to-end testing and bug fixing.
Module 12: Documentation and deployment.

Do not implement all modules at once.

Complete only the module explicitly requested.

After each module:

1. Summarize what was completed.
2. List files created or modified.
3. Explain important technical decisions in simple English.
4. Report tests executed and their actual results.
5. Identify unresolved issues and limitations.
6. Explain how I can verify the implementation.
7. Recommend a meaningful Git commit message.
8. Wait for my review before starting the next module.

Do not unnecessarily modify previously approved
features or UI.

If a change to an approved module becomes necessary,
explain the reason before making significant changes.

==================================================
12. CURRENT TASK - MODULE 01 ONLY
==================================================

Start with research, requirements and architecture.

Create the following documentation:

AGENTS.md

docs/research.md

docs/architecture.md

docs/validation-rules.md

docs/design-system.md

docs/security-performance.md

docs/testing-strategy.md

docs/development-plan.md

Research FileSure's official website and API documentation.

Include source URLs for important factual claims.

Document the exact sandbox restrictions, available
sample identifiers, authentication requirements,
API response structure and error handling wherever
confirmed by official sources.

Clearly mark anything that cannot be verified.

Propose a maintainable project folder structure.

Document the purple-and-white UI design system.

Review the assignment requirements and identify
potential edge cases or missing requirements.

Provide an architecture diagram using Mermaid.

Create AGENTS.md containing persistent development
guidelines for subsequent modules.

Do not generate or reconstruct AI conversation exports.
The ai-chats directory will contain original,
unedited conversation exports added separately.

For this module:

- Do not build the application UI.
- Do not implement the validation engine.
- Do not install application dependencies.
- Do not make authenticated API calls.
- Do not request or expose API keys.
- Do not deploy anything.
- Do not proceed to Module 02.

Complete Module 01 and provide your findings for review.
```

---

# 4. How we will proceed

1. Open Codex and create the project folder `cin-checker`.
2. Paste the above master prompt.
3. Allow Codex to complete Module 01.
4. Share its research findings and architecture with me.
5. We'll review its decisions, identify any mistakes and prepare the Module 02 prompt accordingly.

**We will not blindly accept Codex's output.** I'll help you review the implementation from a developer's perspective, a customer's perspective and an interviewer's perspective.

This approach will also give you genuine evidence of your AI steering skills, which account for **35 out of 100 marks**.

## User

Before we deploy, review all test cases from the perspective of a FileSure reviewer and verify that every requirement passes.

Everything need to documented clearly including Readme.md and testing details, decision.md and i have created a github repo the link is [https://github.com/Amanraj-S/CIN-CHECKER](https://github.com/Amanraj-S/CIN-CHECKER)
when each and every module completed let's update and commit in github repo accordingly let's start our project now give the updated prompt accordingly

## ChatGPT

Perfect, Aman. From now on, we will follow a **professional software development workflow** with module-wise implementation, testing, documentation, GitHub commits and a final independent review before deployment.

**GitHub repository:** [Amanraj-S/CIN-CHECKER](https://github.com/Amanraj-S/CIN-CHECKER)

We will also maintain a `DECISIONS.md` file. This is particularly useful for your interview because it records why we made each technical decision, what alternatives we considered and what we corrected during development.

# 1. Updated development roadmap

| Module | Task | Completion criteria |
|---|---|---|
| 01 | Research and system architecture | Verified requirements and documentation |
| 02 | Project setup and design system | Working development environment |
| 03 | CIN and LLPIN validation engine | Accurate validation logic |
| 04 | Validation engine testing | Automated test cases passing |
| 05 | Homepage and input interface | Professional purple-and-white UI |
| 06 | Results dashboard | Accurate results and error explanations |
| 07 | FileSure Sandbox API | Secure and genuine API integration |
| 08 | Additional features | Filters, search, duplicates and CSV |
| 09 | Security review | Security controls verified |
| 10 | Performance and responsiveness | Benchmarks and device testing |
| 11 | End-to-end testing | Complete functional verification |
| 12 | FileSure reviewer assessment | Independent audit against assignment |
| 13 | Documentation and release preparation | Complete repository documentation |
| 14 | Deployment and production verification | Publicly accessible working application |

**Every completed module must be tested, documented, committed and pushed to GitHub.**

# 2. Updated master prompt for Codex

Copy and paste this entire prompt into Codex.

```text
Act as a senior full-stack software engineer, software
architect, UI/UX designer, security engineer and QA engineer.

We are developing a production-ready CIN and LLPIN Checker
as a recruitment assignment for FileSure India.

This project is important for my recruitment process.

Work carefully, independently verify your assumptions,
and prioritize correctness, maintainability and usability.

Do not blindly accept an implementation simply because
it compiles or appears to work.

========================================================
1. PROJECT INFORMATION
========================================================

Project name: CIN Checker

GitHub repository:
https://github.com/Amanraj-S/CIN-CHECKER

Reference website:
https://www.filesure.in/

Official API platform:
https://www.filesure.in/api-platform

API documentation:
https://api.filesure.in/portal/docs

Deployment target:
Vercel

The repository must remain suitable for public access.

Before starting:

- Inspect the current workspace.
- Check the existing Git repository and remote.
- If the repository is not available locally, clone it.
- Verify that the Git remote points to the correct repository.
- Inspect existing files before making changes.
- Preserve existing user-created files and work.
- Check Git authentication and push availability.
- Do not overwrite existing work.
- Do not force-push.
- Do not expose credentials.

If GitHub authentication is unavailable, clearly report
the issue and continue all independently achievable work.

========================================================
2. ORIGINAL ASSIGNMENT
========================================================

Build a web page where users can paste a list of Indian
Corporate Identity Numbers (CINs) and Limited Liability
Partnership Identification Numbers (LLPINs), one per line.

Example CIN:
L17110MH1973PLC019786

Example LLPIN:
AAA-1234

For each identification number, provide:

1. Valid or invalid format.
2. Exactly what is wrong if invalid.
3. Company or LLP.
4. Listed or unlisted status where applicable.
5. State where encoded.
6. Year of incorporation where encoded.
7. Company type where encoded.

The application must support bulk input and work
properly on both mobile and desktop devices.

It must be publicly accessible without requiring login.

Target users:

- Chartered Accountants.
- Lawyers.
- Business owners.
- Financial professionals.

The application should look and behave like a professional
tool that could be integrated into FileSure's website.

========================================================
3. RECRUITMENT EVALUATION CRITERIA
========================================================

The official evaluation criteria are:

AI Steering:          35 marks
System Architecture: 20 marks
Functionality:       20 marks
Presentation:        15 marks
Design:              10 marks

Total:               100 marks

Keep these criteria in mind throughout development.

The project must demonstrate:

- Independent technical reasoning.
- Research-backed decisions.
- Clear requirements.
- Accurate validation.
- Maintainable architecture.
- Meaningful testing.
- Professional presentation.
- Genuine AI-assisted development.
- Ability to explain and modify the project during
  a live technical interview.

Never fabricate AI mistakes, test results, development
history, research findings or performance measurements.

========================================================
4. THREE NON-NEGOTIABLE PRIORITIES
========================================================

PRIORITY 1: USER-FRIENDLY UI

The application must be intuitive, clean, responsive,
accessible and understandable to a first-time visitor
without requiring instructions.

PRIORITY 2: HIGH SECURITY

Protect credentials, validate all untrusted inputs,
handle API responses safely and follow secure software
development practices.

PRIORITY 3: FAST RESPONSE TIME

Local validation must be immediate and independent of
external API availability.

Optimize bulk processing, rendering, network requests
and production bundle size.

Evaluate every implementation decision against these
three priorities.

========================================================
5. DESIGN AND BRAND REQUIREMENTS
========================================================

The website must use a PURPLE AND WHITE colour combination
inspired by FileSure's official website.

Inspect:
https://www.filesure.in/

Research its publicly visible colours, typography,
buttons, spacing and visual hierarchy.

Use the following provisional design tokens:

Primary Purple:       #6D28D9
Primary Hover:        #5B21B6
Secondary Violet:     #8B5CF6
Light Lavender:       #F5F3FF
Page Background:      #FAFAFC
Card Background:      #FFFFFF
Primary Text:         #18181B
Secondary Text:       #64748B
Border:               #E5E7EB
Success:              #15803D
Error:                #B91C1C
Warning:              #B45309

Verify actual FileSure colours wherever possible.
Document any confirmed differences.

Do not describe unverified colours as official.

Design requirements:

- Predominantly white interface.
- Purple primary buttons.
- Subtle lavender highlights.
- Professional financial SaaS appearance.
- Consistent spacing and typography.
- Reusable design tokens.
- Clear visual hierarchy.
- Minimal shadows.
- Subtle borders.
- Rounded corners.
- Consistent Lucide icons.
- Accessible colour contrast meeting WCAG AA.
- Visible keyboard focus.
- Clear hover, active, disabled and loading states.
- Meaningful empty states.
- Helpful error messages.
- Comfortable mobile interactions.
- No page-level horizontal scrolling.
- No unnecessary animations.
- No excessive gradients.
- No glassmorphism.
- No excessive decorative elements.
- No emojis as application icons.
- No generic AI-generated dashboard appearance.
- No copied proprietary assets or false endorsement.

The input area and primary action must be immediately
visible when the website opens.

========================================================
6. TECHNOLOGY STACK
========================================================

Frontend:

- React
- TypeScript with strict mode
- Vite
- Tailwind CSS
- Lucide React

Backend:

- Vercel Serverless Functions
- TypeScript
- Zod

Registry integration:

- FileSure FREE Sandbox API only

Testing:

- Vitest
- React Testing Library
- Playwright

Code quality:

- ESLint
- Prettier
- GitHub Actions

Deployment:

- Vercel

Use maintained, mutually compatible package versions.

Avoid unnecessary databases, authentication systems,
dependencies and architectural complexity.

Document any justified changes to this stack.

========================================================
7. APPLICATION WORKFLOW
========================================================

The application must support two independent actions.

ACTION 1: CHECK IDs

- Accept multiple CINs and LLPINs.
- Process one identification number per line.
- Perform validation entirely in the browser.
- Decode available information.
- Display precise validation errors.
- Preserve original line numbers.
- Preserve original input for reference.
- Support mixed CIN and LLPIN input.
- Handle blank lines.
- Detect duplicate entries.
- Normalize lowercase and surrounding whitespace
  transparently.
- Preserve registration numbers with leading zeros.
- Never silently correct invalid identifiers.
- Never silently truncate user input.

ACTION 2: CHECK REGISTRY

- Available as an optional action after format validation.
- Trigger only through explicit user interaction.
- Use a secure serverless backend.
- Use FileSure's free sandbox API.
- Display genuine sandbox responses.
- Clearly indicate that the data source is a sandbox.
- Keep registration lookup separate from format validation.
- Handle unsupported identifiers honestly.
- Provide a manual MCA lookup alternative.
- Never automatically transmit the entire input list.
- Never perform paid API operations.

The application must remain functional when the registry
API is unavailable.

========================================================
8. VALIDATION REQUIREMENTS
========================================================

Research official Indian CIN and LLPIN specifications
before implementing validation.

Research and document:

- Listing status codes.
- Industry classification codes.
- Current state codes.
- Historical state and ROC codes.
- Incorporation year rules.
- Company type codes.
- Registration numbers.
- Historical exceptions.
- LLPIN structure and exceptions.

Prioritize authoritative sources:

- Ministry of Corporate Affairs.
- Government of India publications.
- India Code.
- Official government datasets.
- Official FileSure documentation.

Every significant validation assumption must be
documented with supporting evidence where available.

Do not depend exclusively on a single regular expression.

Use modular validation rules capable of returning
multiple independent and actionable errors.

Distinguish between:

- Structural errors.
- Confirmed semantic errors.
- Unrecognized codes.
- Historical exceptions.
- Warnings requiring manual verification.

Do not reject legitimate historical identifiers simply
because they do not appear in modern mappings.

Do not invent undocumented rules.

Do not infer state, incorporation year or listing status
from an LLPIN when that information is not encoded.

A correctly formatted CIN does not establish that a
company is registered.

A missing registry record does not establish fraud.

========================================================
9. FILESURE SANDBOX INTEGRATION
========================================================

Research the official FileSure API documentation.

Confirm and document:

- API authentication.
- Supported sample identifiers.
- Available sandbox endpoints.
- Request format.
- Response schema.
- Error formats.
- Sandbox limitations.
- Rate limits.
- CIN and LLPIN support.
- Restrictions on public demonstrations.

Do not assume undocumented capabilities.

Use only genuine supported sandbox sample records.

Never display mock registry information as genuine
production data.

Mock data is permitted only in isolated automated tests
and must be identified as test fixtures.

Required registry states:

- Not checked.
- Checking.
- Sandbox record found.
- Unsupported sandbox identifier.
- Record not found, when explicitly confirmed.
- Service unavailable.
- Request timeout.
- Rate limited.
- Configuration unavailable.

Do not describe sandbox responses as live MCA verification.

========================================================
10. SECURITY REQUIREMENTS
========================================================

- Keep API credentials exclusively on the server.
- Never expose secrets through frontend code.
- Never use VITE_ prefixes for secret credentials.
- Store secrets in environment variables.
- Include .env.example containing placeholders only.
- Exclude secret files from Git.
- Reject paid live keys in sandbox mode.
- Validate backend requests using Zod.
- Validate external API responses using Zod.
- Apply server-side rate limiting appropriate for
  serverless deployment.
- Apply request size and concurrency limits.
- Restrict registry requests to supported identifiers.
- Use fixed authorized API destinations.
- Handle external data as untrusted.
- Prevent unsafe HTML rendering.
- Protect CSV exports against formula injection.
- Configure appropriate browser security headers.
- Configure a suitable Content Security Policy.
- Avoid exposing internal stack traces.
- Sanitize error responses.
- Do not log API keys or raw user input.
- Avoid persistent storage of user-entered identifiers.
- Audit dependencies before deployment.
- Review the production build for accidental secrets.

Never request that I paste real API credentials into
the AI conversation.

Explain how to configure credentials securely when
the relevant module is reached.

Do not claim the application is completely secure.
Document the security controls actually implemented,
tested and their remaining limitations.

========================================================
11. PERFORMANCE REQUIREMENTS
========================================================

Target the following measurable performance goals:

- 100 IDs validated within 50ms.
- 1,000 IDs validated within 150ms.
- 10,000 IDs validated within 1 second on a documented
  reference laptop.
- Lighthouse performance score of 90 or above.
- Lighthouse accessibility score of 95 or above.
- Largest Contentful Paint under 2.5 seconds.
- Registry request timeout around 5 seconds.

These are engineering targets that must be measured.

Use:

- Efficient linear-time processing.
- Set and Map where appropriate.
- Efficient duplicate detection.
- Pagination or virtualization for large result sets.
- Controlled component rendering.
- Request cancellation.
- Prevention of duplicate API calls.
- Lightweight dependencies.
- Production bundle optimization.

Introduce Web Workers only if benchmark results
justify their use.

Record benchmark environment, input size, execution time
and results.

Never fabricate benchmark values.

========================================================
12. EXPECTED APPLICATION COMPONENTS
========================================================

Plan the following functionality:

- Professional minimal header.
- CIN and LLPIN input panel.
- Try sample data action.
- Check IDs primary button.
- Clear input action.
- Input line count.
- Privacy information.
- Results summary.
- Valid and invalid status indicators.
- Duplicate indicators.
- Search and filtering.
- Desktop results table.
- Responsive mobile result cards.
- Expandable CIN breakdown.
- Detailed validation error explanations.
- Individual copy action.
- CSV export.
- Optional sandbox registry lookup.
- Loading, empty and failure states.
- Minimal footer.

Avoid unnecessary visual elements before the first
validation operation.

========================================================
13. PROJECT ARCHITECTURE
========================================================

Use a modular, maintainable project structure.

Separate responsibilities between:

- UI components.
- Application state.
- Validation engine.
- Business rules.
- Reference data mappings.
- Shared TypeScript types.
- API integration.
- Server-side configuration.
- Security controls.
- Utility functions.
- Automated tests.
- Documentation.

Keep validation logic independent from React components.

Reuse appropriate validation rules between frontend
and backend.

Avoid oversized components, duplicated business logic
and unnecessary abstraction.

The project must be easy to understand, maintain and
modify during a live technical interview.

========================================================
14. DOCUMENTATION REQUIREMENTS
========================================================

Maintain the following documentation throughout
development.

README.md

Include:

- Project overview.
- Problem statement.
- Features.
- Live deployment URL when available.
- Screenshots when available.
- Technology stack.
- Architecture overview.
- Local setup instructions.
- Prerequisites.
- Environment variable configuration.
- Development commands.
- Testing commands.
- Production build instructions.
- Deployment instructions.
- Example input and output.
- Validation methodology.
- Sandbox limitations.
- Security and privacy considerations.
- Performance summary.
- Known limitations.
- Links to detailed documentation.
- Research references.

DECISIONS.md

Maintain a genuine engineering decision log.

For every important decision, record:

- Decision ID.
- Date.
- Context and problem.
- Options considered.
- Selected approach.
- Reason for selection.
- Advantages.
- Trade-offs.
- Evidence or supporting sources.
- Consequences.
- Current status.

Record meaningful decisions such as:

- Local validation versus external API validation.
- FileSure sandbox versus government datasets.
- Separate format and registry statuses.
- React and TypeScript selection.
- Serverless backend selection.
- Historical validation rules.
- Large input handling.
- Privacy decisions.
- API failure handling.
- UI and accessibility decisions.

Do not invent historical decisions.

TESTING.md

Include:

- Testing strategy.
- Test environment.
- Unit testing.
- Integration testing.
- End-to-end testing.
- Manual testing.
- Browser compatibility.
- Mobile testing.
- Accessibility testing.
- Security testing.
- Performance testing.
- Regression testing.
- Test execution commands.
- Actual test results.
- Known defects and unresolved tests.

Maintain a detailed test case table containing:

- Test case ID.
- Module.
- Scenario.
- Preconditions.
- Input.
- Steps.
- Expected result.
- Actual result.
- Status.
- Evidence where available.
- Execution date.

Use the following testing statuses:

PASS
FAIL
BLOCKED
NOT RUN

Never mark a test PASS without executing it.

BUGS.md

Record actual defects discovered during development.

Include:

- Bug ID.
- Related test case.
- Module.
- Severity.
- Description.
- Reproduction steps.
- Expected behaviour.
- Actual behaviour.
- Root cause.
- Correction.
- Regression test.
- Current status.

Do not invent bugs to demonstrate AI mistakes.

CHANGELOG.md

Record meaningful changes completed in each module.

AGENTS.md

Maintain persistent instructions for Codex regarding:

- Project objectives.
- Coding conventions.
- UI requirements.
- Security requirements.
- Performance requirements.
- Testing requirements.
- Documentation requirements.
- Git workflow.
- Sandbox restrictions.
- Module boundaries.

Additional documentation:

docs/research.md
docs/architecture.md
docs/validation-rules.md
docs/design-system.md
docs/security-performance.md
docs/development-plan.md
docs/requirements-traceability.md
docs/deployment.md
docs/final-review.md

Reference documentation from README.md.
Avoid unnecessary duplication between files.

Keep all documentation accurate and synchronized with
the actual implementation.

Clearly distinguish planned features from completed
features.

========================================================
15. AI CHAT SUBMISSION REQUIREMENTS
========================================================

Create the following directory:

ai-chats/

Include a .gitkeep file initially if necessary.

The recruitment assignment requires original unedited
AI conversation exports in Markdown format.

Do not generate, reconstruct, summarize or rewrite
conversations as submission transcripts.

I will provide original exported AI conversation files.

Preserve the original exported files without modification.

Do not include credentials or sensitive information in
AI conversations.

Before public release, identify any potential disclosure
of sensitive information and report it before publishing.

========================================================
16. GITHUB WORKFLOW
========================================================

Official repository:

https://github.com/Amanraj-S/CIN-CHECKER

GitHub updates are required after every successfully
completed module.

For every module:

1. Inspect the current Git status.
2. Confirm the correct branch and remote.
3. Implement only the current module.
4. Run relevant tests and checks.
5. Fix defects introduced by the module.
6. Update README.md where applicable.
7. Update TESTING.md with actual results.
8. Update DECISIONS.md with meaningful decisions.
9. Update BUGS.md when genuine issues are discovered.
10. Update CHANGELOG.md.
11. Review the complete Git diff.
12. Check for credentials and unnecessary files.
13. Stage only relevant files.
14. Create a meaningful Git commit.
15. Push the completed module to the GitHub repository.
16. Verify that the remote branch contains the commit.
17. Report the commit hash and GitHub commit link.

Use conventional commit messages.

Examples:

docs: research CIN and LLPIN validation requirements

chore: initialize React TypeScript project

feat: implement CIN and LLPIN validation engine

test: cover identification validation edge cases

feat: build responsive purple and white checker UI

feat: implement results dashboard and error reporting

feat: integrate FileSure sandbox registry lookup

fix: correct historical state code handling

perf: optimize bulk validation performance

docs: complete project documentation

Never:

- Force-push.
- Delete existing user work.
- Commit credentials.
- Commit node_modules.
- Commit unnecessary build output.
- Disable tests to obtain passing results.
- Fabricate successful GitHub pushes.
- Publish unrelated files.
- Deploy before the final review is completed.

If a GitHub operation fails, explain the exact issue.

A module with a failed push must be reported as
locally completed but GitHub synchronization pending.

========================================================
17. AUTOMATED QUALITY CHECKS
========================================================

Configure appropriate project commands for:

npm run lint
npm run typecheck
npm run test
npm run test:coverage
npm run test:e2e
npm run build
npm audit

Configure GitHub Actions for appropriate automated checks.

Ensure the CI workflow does not require exposing
real API credentials.

Use isolated test fixtures for automated API tests.

Run the genuine sandbox integration separately when
credentials are available.

Do not introduce unnecessary tooling solely to increase
the apparent complexity of the repository.

========================================================
18. MANDATORY TEST COVERAGE
========================================================

At minimum, cover the following scenarios.

CIN VALIDATION:

- Valid listed company.
- Valid unlisted company.
- Public limited company.
- Private limited company.
- One-person company.
- Government company.
- Non-profit company.
- Historical state codes.
- Historical company type codes.
- Invalid listing character.
- Incorrect industry code format.
- Invalid state code.
- Future incorporation year.
- Invalid year format.
- Unknown company type.
- Invalid registration number.
- Registration numbers with leading zeros.
- Incorrect CIN length.
- Multiple independent errors.

LLPIN VALIDATION:

- Valid LLPIN.
- Incorrect letter count.
- Incorrect digit count.
- Missing hyphen.
- Additional hyphen.
- Invalid characters.
- Lowercase input.
- Unavailable CIN-specific information.

INPUT HANDLING:

- Empty input.
- Whitespace-only input.
- Blank lines.
- Mixed CIN and LLPIN input.
- Duplicates.
- Leading and trailing spaces.
- Windows and Unix line endings.
- Unicode characters.
- Special characters.
- Very long individual lines.
- Large batches.
- Original line number preservation.

REGISTRY INTEGRATION:

- Supported sandbox record.
- Unsupported sandbox identifier.
- Invalid response structure.
- Missing credentials.
- Incorrect sandbox configuration.
- API authentication failure.
- Rate limit response.
- Network failure.
- Timeout.
- Repeated clicks.
- Stale response handling.
- Prevention of accidental live API usage.

USER INTERFACE:

- First-time user experience.
- Empty states.
- Validation messages.
- Results summary accuracy.
- Filter correctness.
- Search correctness.
- Copy functionality.
- CSV export correctness.
- Mobile layout.
- Tablet layout.
- Desktop layout.
- Keyboard navigation.
- Colour contrast.
- Loading states.
- Recovery from errors.

SECURITY AND PRIVACY:

- Safe rendering of untrusted text.
- Input length enforcement.
- Server-side request validation.
- Safe CSV export.
- Credential protection.
- Error sanitization.
- Sensitive data logging prevention.
- Request throttling.
- Production bundle secret review.
- Dependency audit.

PERFORMANCE:

- 100 records.
- 1,000 records.
- 10,000 records.
- Duplicate-heavy inputs.
- Large result filtering.
- Large CSV export.
- Slow network conditions.
- API unavailability.
- Production build performance.

Add further relevant cases discovered through research
and implementation.

========================================================
19. REQUIREMENTS TRACEABILITY
========================================================

Maintain docs/requirements-traceability.md.

Map every original assignment requirement to:

- Requirement ID.
- Requirement description.
- Implementation component.
- Relevant source file.
- Relevant test case IDs.
- Verification method.
- Current status.
- Evidence.
- Remaining limitations.

Distinguish between mandatory assignment requirements
and additional enhancements.

Every mandatory requirement must be accounted for
before deployment.

========================================================
20. MODULE-WISE DEVELOPMENT PLAN
========================================================

Module 01:
Research, requirements and system architecture.

Module 02:
Project setup, dependencies and design system.

Module 03:
CIN and LLPIN validation engine.

Module 04:
Comprehensive validation engine testing.

Module 05:
Professional homepage and input interface.

Module 06:
Results dashboard, detailed breakdown and error handling.

Module 07:
Secure FileSure Sandbox API integration.

Module 08:
Search, filtering, duplicates and CSV export.

Module 09:
Security review and security improvements.

Module 10:
Performance optimization, responsive design and
accessibility verification.

Module 11:
End-to-end testing, regression testing and bug fixing.

Module 12:
Independent FileSure reviewer assessment and
pre-deployment audit.

Module 13:
Final documentation, repository cleanup and
release preparation.

Module 14:
Vercel deployment and production verification.

Complete only the explicitly requested module.

Do not begin the next module until I review the
completed work.

========================================================
21. MANDATORY FILESURE REVIEW BEFORE DEPLOYMENT
========================================================

Before deployment, perform a separate independent review
from the perspective of a FileSure technical evaluator.

Assume the reviewer has never seen this application.

Read the original assignment again.

Review actual application behaviour independently of
existing test expectations.

Do not assume the existing tests are correct simply
because they pass.

Perform:

1. Complete requirements traceability review.
2. Independent validation of decoding rules.
3. Review of historical identifiers and exceptions.
4. Review of malformed and unexpected inputs.
5. Independent test case creation.
6. Complete regression testing.
7. First-time user experience review.
8. Visual inspection using actual browser rendering.
9. Mobile, tablet and desktop inspection.
10. Keyboard and accessibility review.
11. API failure and fallback testing.
12. Security and privacy review.
13. Performance benchmarking.
14. Production build verification.
15. Documentation accuracy review.
16. Fresh installation verification.
17. GitHub repository review.
18. Assessment of maintainability during a live interview.
19. Submission deliverables checklist.

Specifically evaluate whether:

- Every mandatory requirement works.
- Error messages explain exactly what is wrong.
- A customer can understand results without instructions.
- LLPIN limitations are communicated clearly.
- Sandbox integration is represented honestly.
- Registration verification is separate from format
  validation.
- Additional features do not interfere with the
  core assignment.
- The application works without external APIs.
- The code is understandable and maintainable.
- The public repository contains no credentials.

Create docs/final-review.md.

Include:

- Overall release readiness.
- Mandatory requirements passed.
- Failed requirements.
- Blocked requirements.
- Test execution summary.
- Remaining bugs.
- Security findings.
- Performance measurements.
- Accessibility findings.
- Mobile and desktop findings.
- Documentation findings.
- Recommended corrections.
- Evidence for each significant conclusion.

Review the project against the official evaluation
categories.

Provide an evidence-based self-assessment only.

Do not invent an official FileSure score or guarantee
selection.

Mark AI steering and presentation as partially assessed
or unassessed when the original transcripts and personal
video are unavailable.

Do not automatically award full marks.

Correct discovered defects and rerun relevant tests.

Continue the review until all mandatory application
requirements pass and no unresolved release-blocking
defects remain.

Do not silently convert blocked or unexecuted tests
into passing tests.

========================================================
22. DEPLOYMENT READINESS REQUIREMENTS
========================================================

Do not deploy until the pre-deployment review has
been completed and I authorize Module 14.

Before deployment, confirm:

- Mandatory application requirements pass.
- Production build succeeds.
- Relevant automated tests pass.
- TypeScript checks pass.
- Lint checks pass.
- Security findings have been resolved or explicitly
  assessed.
- No unresolved critical or high-severity defects.
- No API credentials in GitHub or client bundles.
- Environment variables documented.
- Mobile and desktop layouts verified.
- Sandbox limitations clearly communicated.
- README.md is complete.
- TESTING.md contains genuine execution results.
- DECISIONS.md is updated.
- Known limitations are documented.
- Repository is synchronized with GitHub.

After deployment:

- Verify the public URL.
- Verify access without login.
- Test in a signed-out browser.
- Verify production validation behaviour.
- Verify production sandbox integration when configured.
- Verify mobile responsiveness.
- Check browser console errors.
- Check for failed asset requests.
- Confirm HTTPS.
- Run production smoke tests.
- Update README.md with the actual deployment URL.
- Commit and push deployment documentation.
- Verify the final GitHub state.

Do not claim deployment success without verification.

========================================================
23. COMPLETION REPORT FOR EVERY MODULE
========================================================

After every module, provide a structured report containing:

MODULE NUMBER AND NAME

1. Work completed.

2. Files created and modified.

3. Important technical decisions.

4. Explanation in simple English so I can understand
   and explain the implementation during an interview.

5. Tests executed.

6. Test summary:
   Total:
   Passed:
   Failed:
   Blocked:
   Not run:

7. Bugs identified and corrected.

8. Security considerations.

9. Performance considerations.

10. Documentation updated.

11. Git information:
    Branch:
    Commit message:
    Commit hash:
    Push status:
    GitHub commit URL:

12. Remaining limitations.

13. Steps I can use to verify the module.

14. Recommended next module.

15. Overall module status:
    COMPLETE
    INCOMPLETE
    BLOCKED

Then stop and wait for my review.

========================================================
24. CURRENT TASK: MODULE 01 ONLY
========================================================

Start Module 01.

Research, requirements and system architecture.

First inspect and connect to the existing repository:

https://github.com/Amanraj-S/CIN-CHECKER

Create the following files:

README.md
AGENTS.md
DECISIONS.md
TESTING.md
BUGS.md
CHANGELOG.md
.gitignore

docs/research.md
docs/architecture.md
docs/validation-rules.md
docs/design-system.md
docs/security-performance.md
docs/development-plan.md
docs/requirements-traceability.md

ai-chats/.gitkeep

For Module 01:

- Research official CIN and LLPIN formats.
- Verify sources and provide source URLs.
- Research historical and exceptional identifiers.
- Investigate FileSure's official API documentation.
- Document sandbox restrictions.
- Research the purple-and-white FileSure design.
- Propose the modular folder structure.
- Document system architecture using Mermaid.
- Document the validation strategy.
- Create the initial testing strategy.
- Create the initial requirements traceability matrix.
- Record justified technical decisions.
- Document unresolved questions and assumptions.
- Establish persistent Codex guidelines in AGENTS.md.
- Review documentation for consistency and accuracy.
- Review the Git diff.
- Commit the completed Module 01 documentation.
- Push the commit to the specified GitHub repository.
- Verify the remote commit.

Suggested commit message:

docs: establish CIN checker research and architecture

For this module:

- Do not implement the application UI.
- Do not implement the validation engine.
- Do not install application dependencies.
- Do not make authenticated API requests.
- Do not request API credentials.
- Do not deploy.
- Do not proceed to Module 02.
- Do not mark future implementation tests as passed.

Complete Module 01 and provide the required module
completion report for my review.
```

# 3. Expected GitHub repository after Module 01

Once Codex completes the first module, the repository should contain approximately this structure.

```text
CIN-CHECKER/
│
├── ai-chats/
│   └── .gitkeep
│
├── docs/
│   ├── research.md
│   ├── architecture.md
│   ├── validation-rules.md
│   ├── design-system.md
│   ├── security-performance.md
│   ├── development-plan.md
│   └── requirements-traceability.md
│
├── .gitignore
├── AGENTS.md
├── README.md
├── DECISIONS.md
├── TESTING.md
├── BUGS.md
└── CHANGELOG.md
```

# 4. Our final submission checklist

Before we submit the project to FileSure, we will verify every item below.

| Requirement | Status |
|---|---|
| CIN validation | ⏳ Pending |
| LLPIN validation | ⏳ Pending |
| Detailed error messages | ⏳ Pending |
| Bulk processing | ⏳ Pending |
| FileSure Sandbox integration | ⏳ Pending |
| Purple-and-white professional UI | ⏳ Pending |
| Mobile responsiveness | ⏳ Pending |
| Security verification | ⏳ Pending |
| Performance benchmarks | ⏳ Pending |
| Automated testing | ⏳ Pending |
| Independent reviewer assessment | ⏳ Pending |
| README.md | ⏳ Pending |
| DECISIONS.md | ⏳ Pending |
| TESTING.md | ⏳ Pending |
| Public GitHub repository verification | ⏳ Pending |
| Public deployment | ⏳ Pending |
| Original AI chat Markdown exports | ⏳ Pending |
| AI conversation share links | ⏳ Pending |
| Personal demonstration video | ⏳ Pending |

**One important reminder:** Your deadline is 30 December 2026 at 11:59 PM IST. Keep enough time for testing, deployment, exporting conversations and recording your personal demonstration.

Start with the master prompt above in Codex. Once Module 01 is completed, we will review its findings before proceeding to Module 02.

## User

I have an idea of an additional feature can we add a option of import a csv file containing the id so the user doesn't want to type the ld's line by line

## ChatGPT

Yes, Aman! **CSV import is a genuinely useful additional feature** for this project, especially because our target users are Chartered Accountants, lawyers and business owners who frequently work with Excel spreadsheets.

Imagine a CA has 5,000 company identification numbers in an Excel sheet. They can simply export it as CSV, upload it and validate all the IDs within seconds.

## 1. How the feature should work

The input section will have two options:

- **Paste IDs** — Existing manual input.
- **Import CSV** — Upload or drag and drop a CSV file.

### Example CSV file

| Company Name | CIN / LLPIN |
|---|---|
| Reliance Industries | L17110MH1973PLC019786 |
| Sample Technologies | U72900TN2020PTC123456 |
| Sample LLP | AAA-1234 |
| Invalid Example | ABC-123 |

The application should automatically detect the identification number column.

If multiple columns are available and detection is uncertain, allow the user to select the appropriate column.

## 2. Proposed workflow

```mermaid
flowchart TD
    A[User selects Import CSV] --> B[Upload or drag and drop CSV]
    B --> C[Validate file]
    C --> D[Detect identification column]
    D --> E[Preview imported records]
    E --> F[Click Check IDs]
    F --> G[Existing validation engine]
    G --> H[Display results]
    H --> I[Export validated CSV]
```

## 3. Features we should include

| Feature | Behaviour |
|---|---|
| Drag and drop | Easy file selection |
| Automatic column detection | Recognize CIN, LLPIN, ID and similar headers |
| Manual column selection | Handle custom column names |
| Headerless CSV | Support files containing only IDs |
| Preview | Display first five records |
| Duplicate detection | Identify repeated IDs |
| Invalid records | Preserve and explain errors |
| File size limit | Proposed 5 MB |
| Record limit | Proposed 10,000 records |
| Privacy | Process CSV entirely in the browser |
| Remove file | Allow replacement before validation |
| CSV export | Download processed results |

## 4. Security and performance

- Use **Papa Parse** for reliable CSV parsing.
- Process files locally without uploading them to a server.
- Handle quoted values, commas and different line endings.
- Protect exported CSV files against formula injection.
- Reject unsupported file types and oversized files.
- Never silently discard invalid identification numbers.
- Reuse the existing validation engine.
- Never automatically trigger FileSure API calls during import.

## 5. Additional test cases

| Test ID | Scenario | Expected result |
|---|---|---|
| CSV-01 | Valid CSV | Successfully imported |
| CSV-02 | Mixed CIN and LLPIN | Correctly processed |
| CSV-03 | Empty CSV | Helpful error message |
| CSV-04 | Missing headers | Allow headerless import |
| CSV-05 | Multiple columns | Allow column selection |
| CSV-06 | Duplicate IDs | Duplicates identified |
| CSV-07 | Invalid IDs | Preserve and report errors |
| CSV-08 | Unsupported PDF or Excel file | Reject with explanation |
| CSV-09 | File exceeding size limit | Reject gracefully |
| CSV-10 | 10,000 records | Process without freezing |
| CSV-11 | Malformed CSV | Explain parsing error |
| CSV-12 | Malicious spreadsheet formulas | Handle safely |
| CSV-13 | UTF-8 BOM | Parse correctly |
| CSV-14 | Cancel import | Preserve existing input |

## 6. Where should we implement this?

We can update **Module 08** to include:

- Search
- Filtering
- Duplicate detection
- **CSV import**
- CSV export

We should keep the existing paste functionality unchanged and make CSV import an optional convenience feature.

## 7. Why I recommend this feature

It improves multiple evaluation categories.

| Evaluation category | Benefit |
|---|---|
| AI Steering | Demonstrates your own product thinking |
| Architecture | Demonstrates reusable validation logic |
| Functionality | Supports real-world bulk processing |
| Design | Improves first-time usability |
| Presentation | Provides a meaningful demonstration scenario |

**My recommendation is to implement CSV import and export together.** This creates a complete workflow where a CA can import a spreadsheet, validate thousands of identification numbers, correct mistakes and download the results.

It is a practical enhancement that directly addresses the original business problem without unnecessarily complicating the application.

## User

let's implement the feature make sure that there may be many column but the application need to identify correctly the Id column 

now give me a clear prompt to implement this feature, so i will paste it in codex

## ChatGPT

Aman, the most important part of this feature is **intelligent ID column detection**. We shouldn't depend entirely on column names because different companies maintain spreadsheets in different formats.

For example:

| S.No | Company Name | GSTIN | Registration ID | Location |
|---|---|---|---|---|
| 1 | Company A | 33XXXXX1234X1Z5 | L17110MH1973PLC019786 | Mumbai |
| 2 | Company B | 29XXXXX1234X1Z5 | AAA-1234 | Chennai |

Even though the column is named `Registration ID`, our application should identify it by examining its contents.

We should combine **header recognition, content-based detection and manual confirmation**.

# Codex prompt — Intelligent CSV Import

Copy and paste the following prompt into your existing Codex project.

```text
Implement an additional feature in our existing CIN CHECKER
application called Intelligent CSV Import.

GitHub repository:
https://github.com/Amanraj-S/CIN-CHECKER

Before implementing, inspect the existing application,
AGENTS.md, architecture, validation engine, UI components,
testing framework and documentation.

Understand the current implementation before making changes.

This is an incremental feature addition.

Do not redesign the existing application.
Do not change existing validation rules.
Do not modify existing FileSure sandbox integration.
Do not break any previously implemented functionality.
Preserve the existing purple-and-white design system.

Our three priorities remain:

1. User-friendly UI.
2. High security and privacy.
3. Fast response time.

========================================================
1. FEATURE OBJECTIVE
========================================================

Allow users to import a CSV file containing CINs and LLPINs
instead of manually entering or copying IDs line by line.

The uploaded CSV may contain multiple unrelated columns,
different header names, missing headers, invalid IDs,
duplicate records and mixed CINs and LLPINs.

The application must intelligently identify the correct
identification number column.

Do not rely exclusively on column names.

Use a combination of:

- Header recognition.
- Content-based detection.
- CIN and LLPIN structural pattern analysis.
- Confidence-based column selection.
- Manual column selection when uncertain.

Prioritize accurate column detection.

Never silently select an unrelated column when the
identification column is ambiguous.

========================================================
2. USER INTERFACE
========================================================

Integrate two input methods into the existing input section:

- Paste IDs
- Import CSV

Use accessible tabs or a segmented control consistent
with the existing design system.

Keep Paste IDs as the default option.

The Import CSV interface should contain:

- Drag-and-drop upload area.
- Browse CSV button.
- Appropriate Lucide upload icon.
- Supported file format information.
- Maximum file size information.
- Maximum record count information.
- Download sample CSV option.
- Privacy message.

Suggested privacy message:

"Your CSV is processed locally in your browser.
Your file is never uploaded to our servers."

After selecting a file, display:

- File name.
- File size.
- Total data records.
- Number of columns.
- Detected identification column.
- Column selection dropdown.
- Preview of the first five data records.
- Remove file option.
- Replace file option.
- Check IDs button.

Maintain the existing design language.

Do not introduce unnecessary popups, oversized upload
areas or excessive UI components.

Ensure the interface works on mobile, tablet and desktop.

========================================================
3. CSV PARSING
========================================================

Use Papa Parse or an equivalent reliable CSV parser
if a suitable parser already exists in the project.

Do not parse CSV files using simple string splitting.

Support:

- Standard comma-separated CSV files.
- Semicolon-separated CSV files.
- Tab-delimited CSV files where detected reliably.
- UTF-8 encoding.
- UTF-8 BOM.
- Windows and Unix line endings.
- Quoted fields.
- Commas inside quoted fields.
- Escaped quotation marks.
- Empty cells.
- Blank records.
- Files with headers.
- Files without headers.
- Single-column CSV files.
- Multiple-column CSV files.
- Mixed CIN and LLPIN records.

Preserve original cell values as strings.

Do not enable automatic numeric conversion.

Do not remove leading zeros.

Parse rows positionally so duplicate column names
can be represented and selected independently.

Proposed limits:

Maximum file size: 5 MB.
Maximum data records: 10,000.

Reuse existing application limits where applicable.

Document any necessary differences.

If a file exceeds the supported limits, display a clear
error and do not silently truncate its contents.

========================================================
4. INTELLIGENT ID COLUMN DETECTION
========================================================

This is the most important requirement.

Implement column detection as a separate, reusable,
testable TypeScript utility independent of React.

Example suggested function:

detectIdentifierColumns(rows, headers)

Detection must examine both the column header and
the actual values inside each column.

STEP 1: HEADER NORMALIZATION

Normalize headers by:

- Trimming surrounding whitespace.
- Converting to a consistent case.
- Handling spaces, underscores, hyphens and punctuation.
- Handling common naming variations.

Recognize strong header candidates such as:

CIN
LLPIN
CIN/LLPIN
CIN / LLPIN
CIN Number
CIN No
CIN No.
LLPIN Number
Company CIN
Corporate Identification Number
Corporate Identity Number
Limited Liability Partnership Identification Number
cin_number
company_cin
cin_llpin
Entity CIN

Recognize weaker header candidates such as:

ID
Company ID
Registration ID
Registration Number
Company Registration Number
Entity ID
Identification Number
Business ID

Avoid treating generic headers as definitive proof.

STEP 2: CONTENT-BASED ANALYSIS

Analyze the non-empty values in every column.

Use the existing validation engine and reusable
structural recognition functions wherever appropriate.

Determine:

- Total data records.
- Non-empty values.
- Number of structurally recognizable CINs.
- Number of structurally recognizable LLPINs.
- Number of likely identifiers containing mistakes.
- Number of unrelated values.
- Number of blank values.
- Proportion of identifier-like values.
- Amount of supporting evidence.

Consider both correctly formatted and malformed
identifiers when identifying the correct column.

Column detection and final business-rule validation
must remain separate.

For example, a CIN containing an invalid state code
should still provide evidence that the column contains
CINs.

Do not discard malformed identifiers during detection.

STEP 3: CONFIDENCE-BASED SELECTION

Develop a deterministic, explainable scoring mechanism.

Give higher priority to:

- Strong matching headers.
- A high proportion of recognizable CIN and LLPIN values.
- Consistent identifier structure.
- Sufficient supporting data.

Reduce confidence for:

- Generic column names without supporting content.
- Sequential serial numbers.
- Phone numbers.
- Email addresses.
- Company names.
- PAN numbers.
- GSTIN numbers.
- Dates.
- Postal codes.
- Other unrelated identification numbers.
- Columns containing only one coincidental matching value
  among many unrelated records.

Do not classify a mostly empty column as highly confident
based on a single matching value alone.

Avoid selecting a column solely because it contains
the highest number of non-empty values.

Use both header evidence and content evidence.

Document the scoring rules, confidence thresholds,
minimum evidence requirements and tie-breaking behavior.

Do not present heuristic scores as statistically
calibrated probabilities.

STEP 4: AUTOMATIC AND MANUAL SELECTION

If one column is clearly identifiable:

- Automatically select that column.
- Display the detected column name.
- Highlight it in the preview.
- Allow the user to change the selection.

If multiple columns appear equally appropriate:

- Do not silently choose one.
- Display a helpful explanation.
- Allow the user to select the correct column.

If no reliable identification column is detected:

- Do not reject the entire CSV immediately.
- Display the available columns.
- Allow manual selection.
- Show representative values for each candidate.

If the user manually selects a column:

- Respect the selection.
- Update the preview immediately.
- Recalculate the imported record summary.
- Do not override the user's selection automatically.

========================================================
5. SPECIAL CASE: SEPARATE CIN AND LLPIN COLUMNS
========================================================

Some CSV files may contain separate columns for CIN
and LLPIN.

Example:

Company Name,CIN,LLPIN
Company A,L17110MH1973PLC019786,
Company B,,AAA-1234
Company C,U72900TN2020PTC123456,

Support this scenario.

If both columns are confidently identified as
complementary CIN and LLPIN columns:

- Suggest importing both columns.
- Allow the user to confirm this selection.
- Allow selecting only CIN, only LLPIN or both.
- Preserve the original CSV record order.
- Preserve the source column for each extracted ID.
- Do not combine two IDs into a single identifier.
- If both cells contain values, process both
  independently and identify their source.
- If both cells are empty, report the missing ID.

Do not automatically combine unrelated columns simply
because both contain identifier-like values.

For example, Previous CIN and Current CIN should
require explicit user selection.

========================================================
6. HEADERLESS CSV SUPPORT
========================================================

Support CSV files containing only identifiers.

Example:

L17110MH1973PLC019786
AAA-1234
U72900TN2020PTC123456

The first identification number must not be treated
as a column header.

For headerless CSV files, assign display names:

Column A
Column B
Column C

Provide an accessible option:

"First row contains column headers"

Automatically suggest the correct setting where
possible, but allow the user to change it.

Never silently lose the first data record.

When uncertain, show the first row in the preview
and require confirmation before excluding it.

========================================================
7. CSV PREVIEW AND DATA INTEGRITY
========================================================

Before processing, display a small preview containing
the first five data records.

Display:

- Original CSV record number.
- Selected identification column.
- Original identification value.
- Other column headers when useful for selection.

Highlight selected columns using the existing purple
design system.

For very wide CSV files, use a contained scrollable
preview or an accessible compact mobile alternative.

Do not cause horizontal scrolling across the entire page.

Preserve:

- Original CSV record numbers.
- Original input values.
- Source column names.
- Duplicate occurrences.
- Invalid identification numbers.
- Empty identification cells in otherwise populated rows.

Completely blank records may be skipped but must be
accounted for transparently.

Distinguish between CSV record numbers and physical file
line numbers when quoted fields contain line breaks.

Never remove invalid IDs simply because they fail
the validation rules.

Example:

Company Name,CIN
Company A,L17110MH1973PLC019786
Company B,INVALID123
Company C,
Company D,L17110MH1973PLC019786

Expected behaviour:

Company A: Valid format.
Company B: Invalid format with explanation.
Company C: Missing identification number.
Company D: Valid format and duplicate.

Do not silently return only the valid records.

========================================================
8. EXISTING VALIDATION ENGINE INTEGRATION
========================================================

Reuse the existing CIN and LLPIN validation engine.

Do not implement a separate CSV-specific business
validation engine.

The same identification number entered manually or
imported through CSV must produce the same validation
result.

Both input methods should use the same:

- Normalization rules.
- Identification rules.
- Validation logic.
- Error explanations.
- State mappings.
- Company type mappings.
- Duplicate detection.
- Results components.
- Search and filters.
- CSV export functionality.

Preserve source metadata for CSV records.

When the user clicks Check IDs, pass the extracted
records through the existing validation pipeline.

Avoid converting CSV data into a plain newline-separated
string if that would lose record numbers, empty fields
or source column information.

Do not modify existing FileSure API behaviour.

CSV import must never automatically trigger registry
verification.

========================================================
9. FILE VALIDATION AND ERROR HANDLING
========================================================

Handle the following scenarios gracefully:

- Empty file.
- Header-only file.
- Unsupported file type.
- PDF file.
- XLS or XLSX file.
- Binary file disguised as CSV.
- File exceeding size limit.
- File exceeding record limit.
- Unsupported encoding.
- Malformed CSV.
- Unclosed quotation marks.
- Inconsistent column counts.
- Missing identification column.
- Ambiguous identification columns.
- Empty selected column.
- Duplicate headers.
- File reading failure.
- User cancelling file selection.

Provide clear and actionable messages.

Examples:

"Please upload a CSV file."

"This file contains no data records."

"We couldn't confidently identify the ID column.
Please select the column containing CINs or LLPINs."

"Multiple possible ID columns were found.
Choose the column you want to validate."

"This file exceeds the 5 MB upload limit."

"Your file contains more than 10,000 records."

Do not show technical stack traces to users.

========================================================
10. SECURITY AND PRIVACY REQUIREMENTS
========================================================

- Process the entire CSV locally in the browser.
- Never upload the file to a backend.
- Never send CSV contents to external services.
- Do not store file contents in localStorage.
- Do not log raw CSV contents.
- Do not execute spreadsheet formulas.
- Do not render imported cells as HTML.
- Prevent unsafe HTML injection.
- Preserve existing CSV formula injection protection
  during export.
- Apply file size and record count limits.
- Apply reasonable column and cell length safeguards.
- Treat imported values as untrusted data.
- Validate file contents in addition to extensions.
- Clear imported file references when the user removes
  the file or resets the application.

Do not introduce any external AI API or machine learning
service for column detection.

Use deterministic local TypeScript logic.

========================================================
11. PERFORMANCE REQUIREMENTS
========================================================

Ensure importing large CSV files does not freeze the UI.

- Use efficient CSV parsing.
- Analyze columns efficiently.
- Avoid repeated full-file parsing.
- Avoid unnecessary React rerenders.
- Render only the preview records before validation.
- Reuse existing pagination or virtualization.
- Show loading feedback during file parsing.
- Handle file replacement without stale results.
- Consider Web Workers or chunked parsing if measurements
  demonstrate main-thread blocking.
- Prevent excessive memory consumption from unusually
  wide files.

Benchmark representative CSV files containing:

100 records.
1,000 records.
10,000 records.
Multiple unrelated columns.
Duplicate-heavy records.
Mixed valid and invalid identifiers.

Document actual performance measurements.

========================================================
12. SAMPLE CSV DOWNLOAD
========================================================

Provide a Download Sample CSV action.

The sample file should demonstrate:

- Multiple unrelated columns.
- A clearly recognizable identification column.
- CIN examples.
- LLPIN examples.
- Invalid input examples.
- Duplicate identifiers.
- Empty identification cells.

Use clearly labelled illustrative company names.

Do not imply that generated sample company information
is verified registry data.

Use the original assignment's example identifiers
where appropriate.

========================================================
13. MANDATORY AUTOMATED TEST CASES
========================================================

Implement unit tests for column detection, parsing,
record extraction and existing validation integration.

CSV-01: Single-column CIN file.
CSV-02: Single-column LLPIN file.
CSV-03: Mixed CIN and LLPIN file.
CSV-04: Multiple unrelated columns.
CSV-05: ID column in the first position.
CSV-06: ID column in the middle.
CSV-07: ID column in the last position.
CSV-08: Generic Registration ID header.
CSV-09: Unknown header containing valid CINs.
CSV-10: Headerless CSV.
CSV-11: Headerless CSV with an invalid first ID.
CSV-12: Duplicate headers.
CSV-13: Multiple possible identification columns.
CSV-14: Separate CIN and LLPIN columns.
CSV-15: Previous CIN and Current CIN columns.
CSV-16: GSTIN, PAN and CIN in the same file.
CSV-17: Phone numbers and serial numbers.
CSV-18: Incorrect CIN header with unrelated values.
CSV-19: Correct column containing malformed CINs.
CSV-20: Duplicate identification numbers.
CSV-21: Missing identification cells.
CSV-22: Empty CSV.
CSV-23: Header-only CSV.
CSV-24: Quoted company names containing commas.
CSV-25: Escaped quotes.
CSV-26: UTF-8 BOM.
CSV-27: Semicolon-separated CSV.
CSV-28: Windows and Unix line endings.
CSV-29: Malformed CSV.
CSV-30: Unsupported file format.
CSV-31: File exceeding 5 MB.
CSV-32: Exactly 10,000 records.
CSV-33: More than 10,000 records.
CSV-34: Spreadsheet formula-like values.
CSV-35: HTML-like cell contents.
CSV-36: Manual column selection.
CSV-37: Changing the selected column.
CSV-38: Removing and replacing a file.
CSV-39: Cancelled import.
CSV-40: Existing pasted input preservation.
CSV-41: Manual and CSV validation result consistency.
CSV-42: No automatic registry API calls.
CSV-43: Mobile CSV import usability.
CSV-44: Very wide CSV files.
CSV-45: Mostly empty columns with coincidental matches.
CSV-46: Original CSV record number preservation.
CSV-47: Quoted fields containing line breaks.
CSV-48: Manual header toggle.
CSV-49: All identification values invalid.
CSV-50: Exporting imported validation results safely.

Add further meaningful edge cases where appropriate.

Do not mark any test as passed without executing it.

========================================================
14. IMPORTANT COLUMN DETECTION ACCEPTANCE TESTS
========================================================

Test the detection algorithm against these specific
examples.

EXAMPLE A:

S.No,Company Name,GSTIN,Registration ID,City
1,Company A,33XXXXX1234X1Z5,L17110MH1973PLC019786,Mumbai
2,Company B,29XXXXX1234X1Z5,AAA-1234,Chennai

Expected:
Automatically identify Registration ID.

EXAMPLE B:

Name,Reference,Location
Company A,L17110MH1973PLC019786,Mumbai
Company B,AAA-1234,Chennai

Expected:
Identify Reference based on actual contents.

EXAMPLE C:

ID,Company Name,CIN
1,Company A,L17110MH1973PLC019786
2,Company B,U72900TN2020PTC123456

Expected:
Select CIN and ignore the serial number ID column.

EXAMPLE D:

Previous CIN,Current CIN
L17110MH1973PLC019786,U72900TN2020PTC123456

Expected:
Require manual selection.
Do not silently select either column.

EXAMPLE E:

Company Name,CIN
Company A,L17110MH1973PLC019786
Company B,INVALID123
Company C,
Company D,L17110MH1973PLC019786

Expected:
Select CIN.
Preserve invalid values, missing values and duplicates.

EXAMPLE F:

L17110MH1973PLC019786
AAA-1234
U72900TN2020PTC123456

Expected:
Identify a headerless single-column file.
Preserve all three records.

EXAMPLE G:

Company Name,CIN,LLPIN
Company A,L17110MH1973PLC019786,
Company B,,AAA-1234
Company C,U72900TN2020PTC123456,

Expected:
Recognize complementary CIN and LLPIN columns.
Offer to import both with explicit confirmation.

EXAMPLE H:

Name,Email,Phone,City
Company A,example@example.com,9876543210,Chennai

Expected:
Do not confidently select any column.
Request manual selection.

========================================================
15. DOCUMENTATION AND GITHUB
========================================================

Update the existing documentation:

README.md
DECISIONS.md
TESTING.md
BUGS.md
CHANGELOG.md
docs/architecture.md
docs/requirements-traceability.md
docs/security-performance.md

Document:

- CSV import workflow.
- Supported CSV formats.
- File limits.
- Intelligent column detection algorithm.
- Confidence and ambiguity handling.
- Headerless file handling.
- Local processing and privacy.
- Known limitations.
- Security considerations.
- Actual test results.
- Performance measurements.
- Why deterministic column detection was selected.

Run all existing and newly added relevant checks.

Use the project's existing commands for:

- Linting.
- Type checking.
- Unit testing.
- Integration testing.
- End-to-end testing.
- Production build.
- Dependency auditing.

Review the application in an actual browser where available.

Verify desktop and mobile layouts.

Check that existing features continue working.

Review the complete Git diff.

Commit only relevant changes.

Suggested commit message:

feat: add intelligent CSV import with automatic CIN and LLPIN column detection

Push the completed feature to:

https://github.com/Amanraj-S/CIN-CHECKER

Verify the remote commit.

Do not force-push.
Do not commit credentials.
Do not deploy.

========================================================
16. COMPLETION REPORT
========================================================

After completing this feature, provide:

1. Implementation summary.
2. Files created and modified.
3. Explanation of the column detection algorithm
   in simple English.
4. Explanation of confidence and ambiguity handling.
5. Screenshots or browser verification evidence.
6. Actual automated test results.
7. Performance measurements.
8. Security and privacy verification.
9. Existing feature regression test results.
10. Bugs discovered and corrected.
11. Remaining limitations.
12. Documentation updated.
13. Git commit hash.
14. Verified GitHub commit URL.

Clearly distinguish PASS, FAIL, BLOCKED and NOT RUN.

Do not claim successful testing without evidence.

Implement this additional feature only.

Do not proceed to unrelated modules or deployment.

Stop after completing the feature and wait for my review.
```

---

## One important design decision

I deliberately included **content-based detection and manual fallback** in this prompt.

Consider this CSV:

| ID | Previous CIN | Current CIN | Company Name |
|---|---|---|---|
| 1 | U72900TN2020PTC123456 | L17110MH1973PLC019786 | Company A |

Both identification columns may contain structurally correct CINs. Even a sophisticated algorithm cannot reliably determine which one the customer intends to validate without additional context.

Our application should ask the user to select the appropriate column in that situation.

**The best user experience is to automate confident decisions and give users control over ambiguous ones.** This is also a strong engineering decision to discuss during your FileSure interview.

The character breakdown looks good, and the application correctly identifies the invalid characters in the incorporation year.

However, from a **FileSure reviewer's perspective**, I would improve a few things.

### 1. Make error messages more user-friendly

**Current:**
> Incorporation year needs 4 ASCII digits; “R” at position 11 is invalid.

**Better:**
> Invalid incorporation year: `20RF`. Enter a four-digit year, such as `2020`.

Most CAs, lawyers and business owners may not understand the term ASCII.

### 2. Combine related errors

Instead of displaying two separate error messages for positions 11 and 12, display one consolidated error explaining both incorrect characters.

### 3. Replace "Position count matches"

This message only confirms the character count, not the actual meaning or validity of the segment.

Display meaningful decoded information wherever the mapping is confirmed.

| Field | Current value | Recommended display |
|---|---|---|
| Listing flag | U | Unlisted company |
| Industry code | 74999 | Industry code: 74999 |
| State code | HR | Haryana |
| Incorporation year | 20RF | Invalid year — expected four digits |
| Company type | FTC | Subsidiary of a Foreign Company |
| Registration number | 056386 | Registration number: 056386 |

### 4. Recommended visual appearance

| | |
|---|---|
| **Character breakdown** | Invalid format |

| | |
|---|---|
| {#each ["U","74999","HR","20RF","FTC","056386"] as segment,i} | {segment} · {/each} |

  
    {#each [{label:"Listing status",code:"U",meaning:"Unlisted company"},{label:"Industry code",code:"74999",meaning:"5-digit industry code"},{label:"State",code:"HR",meaning:"Haryana"},{label:"Incorporation year",code:"20RF",meaning:"Expected four digits",error:true},{label:"Company type",code:"FTC",meaning:"Subsidiary of a Foreign Company"},{label:"Registration number",code:"056386",meaning:"6-digit registration number"}] as item}
      <grid-item>

{item.label}

**{item.code}**

<small>{item.meaning}</small>

      </grid-item>
    {/each}
  

| | |
|---|---|
| **Invalid incorporation year** Characters R and F at positions 11 and 12 must be digits. The year must contain four numbers. |  |

### My recommendation

Keep your existing character-by-character highlighting. It is a useful feature that helps users locate errors precisely.

Only improve the error wording and display meaningful decoded values instead of repeatedly showing "Position count matches."

**The application should be technically accurate but understandable to a non-technical customer.**

Based on the screenshot, the year error detection appears correct. The underlying validation logic and other business rules would still need to be tested separately.

## User

check whether it is perfect?

## ChatGPT

The UI looks professional and consistent with the purple-and-white theme. However, **there is one important validation error in the second screenshot that must be corrected before deployment.**

## 1. First screenshot — CIN validation

**Input:** `U22211PN1872PTC000006`

| Field | Displayed result | Review |
|---|---|---|
| Listing status | Unlisted | Correct |
| Industry code | 22211 | Correct extraction |
| State code | PN — Maharashtra (Pune) | Appropriate historical ROC mapping |
| Incorporation year | 1872 | Correct extraction |
| Company type | Private limited | Correct |
| Registration number | 000006 | Correct |
| Registry status | Not checked | Correct |
| Sandbox disclaimer | Test data only | Correct |

**Do not reject 1872 simply because it predates the Companies Act, 1956 or 2013.** Historically incorporated companies can have older incorporation years.

However, the actual registration of this particular company has not been verified.

I recommend changing the green **Valid** label to **Valid format** to avoid misleading customers into believing the company registration has been verified.

## 2. Second screenshot — LLPIN validation

**Input:** `AAA1234`

The application correctly marks it as invalid, but the explanation is partially incorrect.

Current interpretation

| | |
|---|---|
| **AAA** | 1 · 234□ |

Correct interpretation

| | |
|---|---|
| **AAA** | Missing - · **1234** |

The actual problem is **only the missing hyphen**.

The application incorrectly treats `1` as the separator and assumes that the serial number is missing a digit.

| Field | Current result | Correct result |
|---|---|---|
| Prefix | AAA | AAA |
| Separator | Invalid character: 1 | Missing hyphen |
| Serial number | 234 — missing digit | 1234 — correct |
| Entity | Unknown | Likely LLP |
| Validation | Invalid | Invalid format |

### Recommended error message

| | |
|---|---|
| **Missing hyphen** |  |

  The LLPIN must contain a hyphen after the first three letters.

  <caption>Original input</caption>
  `AAA1234`
  <caption>Suggested format</caption>

<small>AAA-1234</small>

  <caption>Suggested correction only. The original input has not been modified.</caption>

This is a genuine validation logic issue, not just a UI issue. Your application should identify the root cause rather than report additional errors caused by shifted character positions.

## 3. Prompt to fix this in Codex

```text
Fix the LLPIN error diagnosis logic in the existing
CIN Checker application.

A genuine validation issue was identified during manual
testing.

Input: AAA1234

Current behaviour:
- Prefix: AAA
- Separator: 1
- Serial number: 234
- Reports a missing serial number digit.
- Reports an invalid separator.
- Entity displayed as Unknown.

This diagnosis is misleading because the actual problem
is only a missing hyphen.

Expected behaviour:
- Entity: Likely LLP
- Prefix: AAA
- Separator: Missing hyphen
- Serial number: 1234
- Status: Invalid format
- Error: Missing hyphen after the first three letters.
- Suggested correction: AAA-1234

Do not automatically correct the original input or
mark it as valid.

Implement structure-aware error diagnosis instead of
relying exclusively on fixed character positions for
malformed identifiers.

Avoid cascading errors caused by a single missing
character shifting subsequent positions.

Apply the same principle to malformed CINs wherever
the root cause can be confidently identified.

When the intended structure is ambiguous, do not guess.

Also replace the generic "Valid" status with
"Valid format" to distinguish structural validation
from registry verification.

Add regression tests for:

AAA1234    - Missing hyphen
AAA-1234   - Valid format
AAA-123    - Missing serial digit
AAA-12345  - Extra serial digit
AA-1234    - Missing prefix letter
AAA_1234   - Incorrect separator
AAA--1234  - Extra separator
AAA123     - Missing hyphen and short serial number
AAA-12A4   - Invalid serial character

Preserve the existing purple-and-white UI.

Do not change unrelated validation rules, historical
state mappings, incorporation year rules or FileSure
sandbox integration.

Run all existing and new regression tests.

Document the actual defect, root cause, correction
and test results in BUGS.md, TESTING.md, DECISIONS.md
and CHANGELOG.md as appropriate.

Commit and push the verified correction to GitHub.

Do not deploy.
Do not make unrelated changes.
```

## 4. Overall review

| Category | Assessment |
|---|---|
| Colour combination | Excellent |
| Layout and spacing | Good |
| CIN information breakdown | Good |
| Historical year handling | Appropriate |
| Sandbox transparency | Good |
| LLPIN error diagnosis | Needs correction |
| User-friendly error messages | Needs minor improvement |
| Deployment readiness | Requires regression testing |

**This is also a strong genuine example of AI steering for your FileSure interview.** You discovered that the AI-generated validator correctly rejected an invalid LLPIN but incorrectly explained why.

Fixing that distinction demonstrates attention to detail and understanding of the actual business requirement.

My assessment is based on the two screenshots; I have not independently executed the underlying code or test suite.

## User

give this entire chat as an md file to me so i will download it

## ChatGPT

For your FileSure submission, you should export this entire conversation directly using a browser extension rather than asking me to recreate it as a Markdown file.

FileSure explicitly states:

> Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat.

I don't have access to the original downloadable conversation transcript, so generating an `.md` file myself would risk violating their submission requirements.

### How to download this entire chat as Markdown

1. Open the [Chrome Web Store](https://chromewebstore.google.com/).
2. Search for **ChatGPT Markdown Exporter**.
3. Install a suitable chat-export extension.
4. Open this conversation.
5. Export the complete conversation in Markdown (`.md`) format.
6. Open the downloaded file and verify that all your prompts and my responses are included without modifications.

### Save it in your GitHub repository

```text
CIN-CHECKER/
└── ai-chats/
    └── chatgpt-cin-checker-development.md
```

Then run:

```bash
git add ai-chats/
git commit -m "docs: add original AI conversation export"
git push origin main
```

**Important:** This conversation contains valuable evidence of your AI steering, including registry verification, sandbox limitations, security decisions, intelligent CSV import and LLPIN validation bug identification.

Preserve the entire original conversation without editing or removing any messages.

## User

give some othe extension so i export as md file because this extension need pro plan to export full chat

## ChatGPT

Try these **free Chrome extensions to export your entire ChatGPT conversation as a Markdown (.md) file without purchasing a Pro plan.**

| | |
|---|---|
| **1. Free AI Exporter — Recommended** Free and unlimited - Supports full conversation export. - Markdown, PDF, Word and TXT. - No sign-up required. - Supports long conversations. [Install from Chrome Web Store](https://chromewebstore.google.com/detail/free-ai-exporter-export-c/objkcakdcilfaphifjfcgfamlnnbinjc)[^11] |  |
| **2. ChatGPT Exporter** - Free Markdown downloads. - Preserves code blocks and formatting. - Preview before downloading. [Install from Chrome Web Store](https://chromewebstore.google.com/detail/chatgpt-exporter/heempelbonbkjeljbeneblolpgjpmmgk)[^12] |  |
| **3. ChatGPT Markdown Export — Open source** - Free open-source alternative. - Supports complete conversation exports. - Supports Markdown, HTML and ZIP. - Requires manual extension installation. [Download from GitHub](https://github.com/thekester/chatgpt-export)[^13] |  |

## How to export using the first extension

1. Install Free AI Exporter.
2. Refresh this ChatGPT page.
3. Open the extension.
4. Select the entire conversation.
5. Choose **Markdown (.md)**.
6. Download the file.
7. Save it inside your GitHub repository's `ai-chats` folder.

**Try the first extension.** Its listing explicitly advertises free, unlimited exports, including long conversations. I haven't personally tested the extension, so verify the downloaded file before submission.

Since this conversation is particularly long, make sure the exported file contains your first message about the FileSure assignment, all subsequent prompts, code blocks and the latest messages. Do not edit the original conversation export.

[^11]: [Free AI Exporter: Export ChatGPT, Claude, Gemini & DeepSeek to PDF & Word](https://chromewebstore.google.com/detail/free-ai-exporter-export-c/objkcakdcilfaphifjfcgfamlnnbinjc?utm_source=chatgpt.com)
[^12]: [ChatGPT Exporter](https://chromewebstore.google.com/detail/chatgpt-exporter/heempelbonbkjeljbeneblolpgjpmmgk?utm_source=chatgpt.com)
[^13]: [GitHub - thekester/chatgpt-export: Browser extension to export and archive ChatGPT conversations as Markdown, HTML, or ZIP, including images, files, sources, and conversation branches.](https://github.com/thekester/chatgpt-export?utm_source=chatgpt.com)

## User

[Attachment: chatgpt-export-cin-checker-project-2026-12-30.md]

check whether the full chat is available

## ChatGPT

I checked your uploaded Markdown file. **The export contains most of the conversation, including the major project development discussions, but it is not completely intact.**

## 1. File verification

  
    <grid-item>
      <caption>Total messages</caption>

**26**

    </grid-item>
    <grid-item>
      <caption>Total lines</caption>

**5,076**

    </grid-item>
    <grid-item>
      <caption>Your messages</caption>

**13**

    </grid-item>
    <grid-item>
      <caption>ChatGPT responses</caption>

**13**

    </grid-item>
  

| | |
|---|---|
| File format | Markdown (.md) |

| | |
|---|---|
| File size | Approximately 155 KB |

## 2. Content verification

| Conversation topic | Status |
|---|---|
| Original FileSure problem statement | Available |
| Initial project explanation | Available |
| Fake CIN with correct format | Available |
| MCA registration and visibility | Available |
| FileSure API research | Available |
| Project architecture and planning | Available |
| Zod explanation | Available |
| Purple-and-white UI requirements | Available |
| Module-wise Codex prompts | Available |
| GitHub and documentation requirements | Available |
| CSV import feature idea | Available |
| Intelligent ID column detection prompt | Available |
| LLPIN missing hyphen bug discussion | Available |
| Chat export extension discussion | Available |

## 3. Issues identified

| Issue | Status |
|---|---|
| First message included | Pass |
| Latest message before export included | Pass |
| Code block formatting | Pass |
| Research source links | Pass |
| Screenshot attachments | Missing |
| First character breakdown review as a separate conversation turn | Not preserved separately |

The extension has omitted your uploaded screenshots. Some conversation content also appears to have been merged into other messages.

## 4. Can you submit this file?

**Yes, it is useful submission evidence, but I recommend obtaining a more complete export if possible.** I cannot certify that every message is preserved verbatim.

The file contains the important evidence of your AI steering, research, independent feature ideas, security requirements and bug identification.

Save the original exported file inside:

```text
CIN-CHECKER/
└── ai-chats/
    └── chatgpt-export-cin-checker-project-2026-12-30.md
```

Also ensure you submit:

- The original ChatGPT share link.
- Your complete Codex conversation history.
- Any other AI conversations used for this project.

**Do not manually modify the exported conversation.** FileSure specifically requires original, unedited AI chats.

## User

for codex what can be done? how to export .md file

## ChatGPT

For your **FileSure Codex conversation**, you need to export the original development history, including your prompts, Codex responses, implementation discussions, testing and bug fixes.

Since FileSure specifically asks for unedited AI conversations, do not ask Codex to summarize or recreate its chat history.

The export method depends on whether you used Codex through VS Code, the Codex desktop app, the terminal (CLI), or the website.

## Method 1 — Export Codex using a free tool (recommended)

If you are using the Codex VS Code extension, desktop app or CLI on Windows, you can convert its locally saved chat history into Markdown using an open-source exporter.

**Step 1: Open the terminal in VS Code**

**Step 2: Download the exporter**

```powershell
git clone https://github.com/jinghan23/codex-export.git
```

**Step 3: Open the downloaded folder**

```powershell
cd codex-export
```

**Step 4: List your Codex conversations**

```powershell
python scripts/export.py --list
```

**Step 5: Identify your CIN Checker conversation and copy its session ID.**

**Step 6: Export the complete conversation**

```powershell
python scripts/export.py YOUR_SESSION_ID codex-cin-checker.md
```

Replace `YOUR_SESSION_ID` with the actual session ID.

The exporter includes user prompts, assistant responses, tool calls and tool outputs by default. Do not use the `--brief` option for this submission.[^14]

[View Codex Exporter on GitHub](https://github.com/jinghan23/codex-export)

## Method 2 — Locate your original Codex chat files

If the first method doesn't work:

1. Press `Windows + R`.
2. Enter the following path:

   ```text
   %USERPROFILE%\.codex\sessions
   ```

3. Open the folders corresponding to your project development dates.
4. Locate the files beginning with `rollout-` and ending with `.jsonl`.

These are the original locally stored Codex session records. They can be converted to Markdown using a JSONL-to-Markdown converter.[^15]

[Free JSONL-to-Markdown converter on GitHub](https://github.com/erm-git/codex-ide-jsonl-to-md)

## Final GitHub folder structure

Your repository should contain something like this:

```text
CIN-CHECKER/
├── ai-chats/
│   ├── chatgpt-export-cin-checker-project-2026-12-30.md
│   └── codex-cin-checker.md
├── src/
├── README.md
├── DECISIONS.md
└── TESTING.md
```

If you used multiple Codex sessions, export each relevant session separately.

**Important:** Before pushing the files to your public GitHub repository, check that your FileSure API key, credentials and other secrets are not exposed.

I have verified the exporters' documented capabilities, but I haven't executed them on your computer.

**Are you using Codex in VS Code, the Codex desktop application, or the browser?** Tell me which one, or send a screenshot, and I'll guide you through the exact export process.

[^14]: [codex-export/README.md at main · jinghan23/codex-export](https://github.com/jinghan23/codex-export/blob/main/README.md?utm_source=chatgpt.com)
[^15]: [GitHub - erm-git/codex-ide-jsonl-to-md: Codex Extension, Codex CLI, and Gemini CLI jsonl / json chat to markdown converter. Has useful command line switches for flexiblity.](https://github.com/erm-git/codex-ide-jsonl-to-md?utm_source=chatgpt.com)

## User

i have a single codex chat for this project so give a prompt that i will give codex so it will export AI chat in md file

## ChatGPT

Copy and paste the following prompt into your existing **Codex CIN Checker conversation**.

This prompt instructs Codex to export the original session history programmatically rather than rewriting the conversation, which is important for FileSure's submission requirements.

```text
Export the complete original AI conversation history of
this CIN CHECKER project into a Markdown (.md) file.

This is a mandatory submission requirement for my
FileSure recruitment assignment.

IMPORTANT:

Do not summarize, reconstruct, rewrite or generate the
conversation from your memory or current context.

Instead, locate the original Codex session history stored
on my computer and programmatically convert the original
session records into Markdown.

Follow these requirements:

1. Identify the original Codex session associated with
   this CIN CHECKER project.

2. Locate the original session history file, typically
   stored in the .codex/sessions directory, or the
   appropriate location for the current Codex environment.

3. Read the complete original session history.

4. Use a reliable session exporter or programmatic
   JSONL-to-Markdown conversion.

5. Preserve the original chronological order.

6. Include all available:
   - My original prompts.
   - Your original responses.
   - Implementation discussions.
   - Code blocks.
   - Technical decisions.
   - Tool calls and tool results.
   - Testing discussions.
   - Error messages.
   - Bug identification and corrections.
   - GitHub and deployment discussions.

7. Preserve the original message text without rewriting,
   shortening, correcting or paraphrasing it.

8. Do not omit earlier messages due to context
   compaction or conversation length.

9. Save the exported Markdown file inside the existing
   project repository at:

   ai-chats/codex-cin-checker-full-chat.md

10. Verify the exported file against the original
    session history.

11. Check that the first and latest available messages
    are included.

12. Check whether any messages, attachments or tool
    results could not be exported.

13. Scan the exported file for API keys, credentials,
    authentication tokens and other sensitive information.

14. If sensitive information is found, report the issue
    without displaying the secret. Do not silently edit
    the original transcript or publish it.

15. Do not modify the original Codex session file.

16. Do not modify any existing application code,
    functionality, UI or project configuration.

17. Do not commit or push the exported file until
    I review and approve it.

After exporting, provide a verification report containing:

- Original session ID.
- Original session file location.
- Exported Markdown file location.
- Total original user messages.
- Total exported user messages.
- Total original assistant messages.
- Total exported assistant messages.
- Exported file size.
- First message verification.
- Latest message verification.
- Missing or omitted content, if any.
- Sensitive information scan result.
- Export completeness status.

If the original session history is inaccessible,
report the limitation instead of reconstructing
the conversation.

The final Markdown file must be a genuine export of
the original Codex session, not an AI-generated rewrite.
```

## Expected output

Your repository should contain:

```text
CIN-CHECKER/
└── ai-chats/
    ├── chatgpt-export-cin-checker-project-2026-12-30.md
    └── codex-cin-checker-full-chat.md
```

## After verifying the exported file

Run these commands to upload it to GitHub:

```bash
git add ai-chats/
git commit -m "docs: add original AI conversation exports"
git push origin main
```

**Important:** Codex must convert the original stored session records, not generate the conversation from memory. This is the distinction FileSure specifically requires.

The only potential blocker is whether your Codex environment has access to its original session history. The prompt instructs Codex to report that limitation rather than produce an incomplete or reconstructed transcript.