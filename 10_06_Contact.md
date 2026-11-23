# 10_06 — Page Specification: Contact

| Field | Value |
|---|---|
| Page ID | P-06 |
| URL | `/contact` |
| Template | Form |
| Document | 10_Page_Specifications/10_06_Contact.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 03 PRD (F-08), 04 SRS (SRS-020 to 028, Section 4.4), 05 FR (FR-CONT), 06 NFR (SEC, REL, PRIV), 08 Journey (Jordan), 09 Sitemap |

> Component names are defined in `11_Component_Specifications/`. Breakpoints follow doc 15.

---

## 1. Purpose

Turn interest into a conversation with as little friction as possible. The page must work on a phone, survive failures without losing the visitor's text, and always offer a second route (email copy, LinkedIn).

## 2. Business Goal

| Goal | Measure |
|---|---|
| Win interview invites and freelance enquiries | `contact_success` per month |
| Reliable delivery | Form success rate 95%+ (doc 01) |
| Qualify freelance leads without jargon | Messages mention a concrete need (reviewed manually) |
| Protect the inbox | Spam reaching inbox under 1 per week |

## 3. User Goal

| Persona | What they want |
|---|---|
| Rina | Send a quick note or copy the email. |
| Sam | Ask a technical question. |
| Jordan | Explain his need in plain words, on a phone, and know when he will hear back. |
| Casey | Say hello or ask for feedback. |

## 4. Target Audience
Primary: recruiters and clients. Secondary: engineers. Tertiary: peers.

---

## 5. Sections (in order)

| # | Section | ID | Purpose | Required |
|---|---|---|---|---|
| 1 | Page header | `header` | `h1`, short intro, reply promise | ✅ |
| 2 | Contact form | `form` | Main conversion | ✅ |
| 3 | Direct options | `direct` | Email copy, LinkedIn, GitHub | ✅ |
| 4 | Work with me | `work-with-me` | Freelance path (same block as Home) | ✅ |
| 5 | Privacy note | `privacy-note` | Plain-language data notice | ✅ |

On desktop the form and the direct options sit side by side. The privacy note stays within the form area so it is seen before sending (SRS-028).

---

## 6. Components

| Component | Used in | Notes |
|---|---|---|
| SiteHeader, SiteFooter, SkipLink | Page frame | Shared |
| PageHeader | Header | `h1` "Contact" with prompt label `~/contact$` |
| ContactForm | Form | Island. Owns state machine (Section 9) |
| FormField (text, email, textarea) | Form | Label, hint, error, counter |
| HoneypotField | Form | Hidden from people and assistive tech |
| SubmitButton | Form | Loading state, disabled while sending |
| FormStatusPanel | Form | Success, error, rate-limited variants |
| CharacterCounter | Message field | Live count, polite announcement at thresholds |
| CopyEmailButton | Direct options, error fallback | Shared |
| ExternalLink | Direct options | LinkedIn, GitHub, with "opens in new tab" |
| WorkWithMeBlock | Section 4 | Shared with Home |
| PrivacyNote | Section 5 | Links to `/privacy` |
| TerminalWindow | Direct options | Optional frame, styled `cat contact.txt` |
| ScrollReveal | Sections 3–4 | Doc 14 rules |

---

## 7. Layout

### 7.1 Desktop wireframe (≥ 1024 px)

```
┌──────────────────────────────────────────────────────────────┐
│ SiteHeader                                                    │
├──────────────────────────────────────────────────────────────┤
│ ~/contact$                                                    │
│ Contact                                       (h1)            │
│ Send a short message. I reply within 2 days. (TBC)            │
├───────────────────────────────┬──────────────────────────────┤
│ Name *                        │ $ cat contact.txt             │
│ [__________________]          │ Email   [ Copy email ]        │
│ Email *                       │ LinkedIn  ↗                   │
│ [__________________]          │ GitHub    ↗                   │
│ Subject (optional)            │                               │
│ [__________________]          │ $ ./work-with-me              │
│ Message *            0/2000   │ What I build / How I work /   │
│ [                  ]          │ How to start                  │
│ [ Send message ]              │                               │
│ Privacy note + link           │                               │
├───────────────────────────────┴──────────────────────────────┤
│ SiteFooter                                                    │
└──────────────────────────────────────────────────────────────┘
```

### 7.2 Layout rules

| Rule | Detail |
|---|---|
| Columns | Desktop: form about 60%, direct options and Work with me about 40%. Below 1024 px: single column, form first. |
| Inputs | Full width of their column, minimum height 44 px, 16 px text (prevents mobile zoom). |
| Labels | Always visible above the field. Placeholders are examples only, never labels. |
| Required marker | Text "(required)" in the label, plus an asterisk. Not colour only. |
| Status panel | Appears directly above the form fields so it is not hidden by the mobile keyboard. |

---

## 8. Content Structure

> Draft copy. Follows voice rules in doc 02. Error messages come from doc 05, Section 9.

### 8.1 Header

| Element | Content |
|---|---|
| `h1` | `Contact` |
| Intro | `Got a role, a project, or a question? Send a short message. I reply within 2 days.` (**TBC** reply time) |

### 8.2 Form fields

| Field | Label | Hint | Rules (FR-CONT, SRS 4.4) |
|---|---|---|---|
| Name | `Your name (required)` | — | 2–80 chars. `autocomplete="name"` |
| Email | `Your email (required)` | `I only use this to reply.` | Valid format. `autocomplete="email"`, email keyboard on mobile |
| Subject | `Subject (optional)` | `For example: Internship at Acme` | Up to 120 chars |
| Message | `Message (required)` | `What do you need? A few sentences is plenty.` | 20–2000 chars after trim. Live counter |
| Honeypot | (hidden) | — | Must stay empty |

### 8.3 Status messages

| State | Message | Behaviour |
|---|---|---|
| Success | `Message sent. I usually reply within 2 days.` | Form clears. Focus moves to the panel. Button **Send another** appears. |
| Server error | `Something went wrong. Your message is still here. Try again or email me directly.` | Text kept. Copy-email button shown. |
| Rate limited | `Too many messages. Please try again in a few minutes.` | Text kept. |
| Offline | `You seem to be offline. Your message is still here.` | Text kept. |
| Validation | Per-field messages from doc 05 | First invalid field gets focus. |

### 8.4 Direct options
- Email: **Copy email** button (never a plain `mailto:` in HTML, SRS-027). Confirms with `Copied!`.
- LinkedIn and GitHub: links with "opens in new tab".
- Phone: never shown.

### 8.5 Privacy note
`I use your details only to reply to you. Your message is sent to my email and is not stored on this site. Read the privacy page.` (links to `/privacy`)

---

## 9. Form State Machine

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Validating: submit
    Validating --> Idle: invalid, focus first error
    Validating --> Sending: valid
    Sending --> Success: 200 delivered
    Sending --> RateLimited: 429
    Sending --> Error: 5xx or network
    RateLimited --> Idle: edit or retry
    Error --> Idle: retry, data kept
    Success --> Idle: send another
```

| Rule | Detail |
|---|---|
| Double submit | Button disabled during Sending (FR-CONT-04). |
| Honeypot filled | UI shows success. Nothing is delivered. Not logged as a user event. |
| Request timeout | 10 seconds, then Error state. |
| Server validation | Same rules as the client (SRS-021). Field errors map back to the same fields. |
| Analytics | `contact_success`, `contact_error` with no personal data (FR-CONT-12). |

---

## 10. Navigation

| Element | Behaviour |
|---|---|
| Header "Contact" | Styled as a button. Active state, `aria-current="page"`. |
| Path label | `~/contact$` (decorative) |
| In-page anchors | `#form`, `#work-with-me` (plain hash) |
| Links out | LinkedIn, GitHub (external-link rules, FR-G-05) |
| Keyboard | Skip link, header, fields in visual order, submit, direct options |

---

## 11. Call-to-Actions

| CTA | Type | Target | Event |
|---|---|---|---|
| Send message | Primary | Form submit | `contact_success` or `contact_error` |
| Copy email | Secondary | Clipboard | — |
| LinkedIn | Link | External | `external_link_click` (`linkedin`) |
| GitHub | Link | External | `external_link_click` (`github`) |
| Send another | Secondary | Resets form | — |
| Privacy page | Link | `/privacy` | — |

---

## 12. Responsive Behaviour

| Viewport | Behaviour |
|---|---|
| Mobile < 640 px | Single column. Large inputs. Submit button full width and sticky above the keyboard is **not** used (it hides fields). Status panel scrolls into view. |
| Tablet 640–1023 px | Single column, max form width about 560 px, centred. |
| Desktop ≥ 1024 px | Two columns as in the wireframe. |
| Wide ≥ 1440 px | Content stays within max width. |

The page works at 320 px with no horizontal scroll. Inputs use `inputmode` and `autocomplete` correctly. After a successful send on mobile, the panel is scrolled into view.

---

## 13. Accessibility Requirements

| Area | Requirement |
|---|---|
| Labels | Every field has a visible, programmatically linked label (NFR-A11Y-08). |
| Errors | Linked with `aria-describedby`. Invalid fields set `aria-invalid`. An error summary at the top lists issues with links on submit. |
| Focus | On failed validation, focus goes to the first invalid field (FR-CONT-02). On success, focus goes to the success panel. |
| Live regions | Status panel uses `role="status"` (success) or `role="alert"` (error). Character counter announces at 90% and 100% only, not every key press. |
| Honeypot | `aria-hidden`, `tabindex="-1"`, off-screen, not `display:none` alone. No label read by screen readers. |
| Autofill | `autocomplete` tokens set. Paste is never blocked. |
| Touch | Targets ≥ 44 × 44 px. |
| Motion | No animated validation shake. Opacity or colour change only. |
| Colour | Errors use icon plus text, not red only (NFR-A11Y-12). |
| Timeouts | No session timeouts that clear the form. |

---

## 14. SEO Requirements

| Item | Value |
|---|---|
| Title | `Contact | Fahim, Full Stack Developer in Training` |
| Meta description | `Contact Fahim, an Auckland IT student. Send a message about a role, internship, or web project.` |
| Canonical | `/contact` |
| Structured data | `ContactPage` with `Person`. No phone or address. |
| Indexing | Index, follow |
| Query strings | `?subject=` prefill is ignored for indexing (canonical stays `/contact`). |

---

## 15. Performance Requirements

| Item | Requirement |
|---|---|
| LCP element | The `h1` and intro. No images. |
| JavaScript | ContactForm island loads on this page only. Target under 15 KB compressed beyond shared runtime. |
| Validation | Client-side only logic, no heavy libraries. |
| Third parties | None loaded on page load. If a CAPTCHA is added later, load it only on first focus of the form. |
| INP | Typing and validation stay under 200 ms. |
| CLS | Reserve space for the status panel and error text. |

---

## 16. Security Requirements

| Area | Requirement |
|---|---|
| Transport | HTTPS only. Form posts to the site's own endpoint. |
| Input | All values treated as text. Never inserted as HTML (NFR-SEC-05). |
| Abuse | Honeypot plus rate limit (NFR-SEC-06). Optional CAPTCHA only if spam appears. |
| Secrets | Email service key lives only in host environment settings (NFR-SEC-04). |
| Headers | Standard security headers (doc 20). Form endpoint rejects cross-origin posts. |
| Logging | Delivery failures logged with no message text or email (NFR-OBS-04). |

---

## 17. States and Edge Cases

| Situation | Behaviour |
|---|---|
| JavaScript off | Form still posts normally if the endpoint supports plain form posts and redirects to a plain success page. If not possible, show the email copy fallback text and the LinkedIn link. **Decision in doc 17.** |
| Email service down | Error state with email fallback. Failure notification to owner (NFR-OBS-04). |
| Pasted text with only spaces | Invalid after trim (FR-CONT-11). |
| Emoji and non-English text | Accepted. Length counted in characters. |
| Very fast submit (< 2 s after load) | Treated as likely bot. Silent success, no delivery. |
| Back button after success | Shows an empty form. No resubmission. |
| Clipboard blocked | Show the address in a selectable text field instead. |

---

## 18. Acceptance Criteria

| # | Criterion |
|---|---|
| AC-1 | *Given* the message has 10 characters, *when* I submit, *then* the message error shows, no request is sent, and focus moves to the message field. |
| AC-2 | *Given* all fields are valid, *when* I submit, *then* the button shows loading, a single request is sent, and the success panel receives focus. |
| AC-3 | *Given* the service is down, *when* I submit a valid form, *then* the error panel shows with the copy-email button and my text remains. |
| AC-4 | *Given* a bot fills the honeypot, *then* no email is delivered and the UI looks successful. |
| AC-5 | *Given* I send many messages quickly, *then* I see the rate-limit message and my text is kept. |
| AC-6 | *Given* I click **Copy email**, *then* the address is copied and `Copied!` is announced to screen readers. |
| AC-7 | *Given* I use only a keyboard, *then* I can complete and send the form, and focus order matches visual order. |
| AC-8 | *Given* a screen reader, *then* each field announces its label, hint, required state, and error. |
| AC-9 | *Given* a 320 px phone, *then* all fields are usable, nothing scrolls sideways, and the keyboard does not hide the focused field. |
| AC-10 | *Given* I inspect the page source, *then* no plain email address or phone number appears. |
| AC-11 | *Given* analytics are on, *then* `contact_success` and `contact_error` fire with no name, email, or message text. |
| AC-12 | *Given* I run Lighthouse on mobile, *then* Performance ≥ 90, Accessibility = 100, SEO = 100. |

---

## 19. Future Improvements

| Idea | Version |
|---|---|
| Prefill subject from project page (`Question about EduTrack`) | v1.1 |
| Cloudflare Turnstile or similar CAPTCHA if spam appears | On demand |
| Calendar booking link for recruiters | v1.2 |
| "Ask Fahim" AI assistant next to the form | v1.1 |
| Auto-reply email confirming receipt | v1.2 |

---

## 20. Open Items

1. Confirm the reply-time promise (suggest "within 2 days").
2. Confirm the public email address.
3. Decide the no-JavaScript fallback in doc 17.
4. Confirm LinkedIn URL and GitHub username.

---

## 21. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
