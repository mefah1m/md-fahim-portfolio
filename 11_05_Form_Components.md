# 11_05 — Form Components

| Field | Value |
|---|---|
| Document | 11_Component_Specifications/11_05_Form_Components.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Template | See 11_00, Section 2 |

Components: ContactForm · FormField · HoneypotField · CharacterCounter · SubmitButton · FormStatusPanel · PrivacyNote

> Messages and rules come from doc 05 (Section 9) and doc 10_06. If a rule differs, doc 05 wins.

---

## 1. ContactForm

| Field | Specification |
|---|---|
| Purpose | Collect and send a contact message reliably, without losing the visitor's text. |
| Description | Form with Name, Email, Subject (optional), Message, a hidden honeypot, a submit button, and a status panel. Runs the state machine in doc 10_06 Section 9. **Island.** |
| Location | Contact page. |
| Inputs | Endpoint URL (from config), field rules (from shared schema), reply-time text (from content data). |
| Outputs | A POST of `{name, email, subject, message, website}` to the contact endpoint. Events: `contact_success`, `contact_error` (no personal data). |
| States | Idle, validating, sending, success, error, rate-limited, offline. |
| Hover behaviour | Per Button and field styles. |
| Loading state | Submit button shows loading and is disabled. Fields stay editable but the form blocks a second submit (FR-CONT-04). |
| Error state | Error panel with `Something went wrong. Your message is still here. Try again or email me directly.` and the CopyEmailButton. Typed text is kept. |
| Validation | Name 2–80, valid email, subject ≤ 120, message 20–2000 after trim. Runs on blur and on submit. The same shared schema runs on the server (SRS-021). |
| Animations | Panel fade-in only. No shake. None under reduced motion. |
| Accessibility | Labels, hints, `aria-describedby` for errors, `aria-invalid`. Error summary on submit with links to fields. First invalid field receives focus. Success panel receives focus. `autocomplete` tokens set. No keyboard trap. Works at 200% zoom. |
| Responsive behaviour | Single column. Inputs ≥ 44 px high, 16 px text. Status panel placed above the fields. Mobile keyboard never hides the focused field. |
| Dependencies | FormField, HoneypotField, SubmitButton, FormStatusPanel, CopyEmailButton, shared validation schema, analytics helper, contact endpoint (doc 17). |
| Reusability | Contact only in v1.0. Field components are reusable for future forms. |
| Acceptance criteria | *Given* a 10-character message, *when* I submit, *then* no request is sent and focus moves to the message field. *Given* a failed request, *then* my text remains and the email fallback shows. *Given* a double click on submit, *then* one request is sent. *Given* the honeypot is filled, *then* the UI shows success and nothing is delivered. |

---

## 2. FormField

| Field | Specification |
|---|---|
| Purpose | One accessible input with label, hint, and error. |
| Description | Wrapper for `input` or `textarea`. Visible label above, optional hint below the label, error text below the input with an icon. |
| Location | ContactForm. |
| Inputs | `id`, `name`, `label`, `hint`, `type`, `required`, `autocomplete`, `inputmode`, `maxLength`, `value`, `error`, `rows` (textarea). |
| Outputs | `change`, `blur` events. Validation result. |
| States | Default, hover, focus, filled, invalid, disabled. |
| Hover behaviour | Border tint. |
| Loading state | N/A. |
| Error state | Error text linked by `aria-describedby`, `aria-invalid="true"`, icon plus text. |
| Validation | Rule set passed in. Message strings come from content data (doc 05). |
| Animations | Border and colour transition under 150 ms. |
| Accessibility | Real `label` linked by `for`. Required shown in text. Placeholder never replaces the label. Control border contrast ≥ 3:1. Error colour contrast ≥ 4.5:1. |
| Responsive behaviour | Full width. 16 px text avoids mobile zoom. |
| Dependencies | CharacterCounter (message), tokens. |
| Reusability | Any future form. |
| Acceptance criteria | *Given* a screen reader, *then* label, hint, required state, and error are all announced. *Given* an invalid field, *then* an error icon and text show, not colour alone. |

---

## 3. HoneypotField

| Field | Specification |
|---|---|
| Purpose | Catch simple bots without bothering people. |
| Description | A text input named `website`, positioned off-screen, not focusable, ignored by assistive tech. |
| Location | ContactForm. |
| Inputs | None. |
| Outputs | Its value is sent. A non-empty value means spam. |
| States | Empty, filled (bot). |
| Hover behaviour | N/A. |
| Loading state | N/A. |
| Error state | N/A. No visible message ever. |
| Validation | Must be empty. Filled means silently drop the message and still show success. |
| Animations | None. |
| Accessibility | `aria-hidden="true"`, `tabindex="-1"`, `autocomplete="off"`. Not hidden with `display:none` alone so simple bots still fill it. |
| Responsive behaviour | N/A. |
| Dependencies | ContactForm, server check. |
| Reusability | Any public form. |
| Acceptance criteria | *Given* I use keyboard only, *then* I never tab into it. *Given* a screen reader, *then* it is not announced. *Given* it is filled, *then* no email is sent. |

---

## 4. CharacterCounter

| Field | Specification |
|---|---|
| Purpose | Show message length and limits (FR-CONT-03). |
| Description | Text such as `120 / 2000`, with a minimum hint until 20 characters are reached. |
| Location | Message field. |
| Inputs | `current`, `min`, `max`. |
| Outputs | Visible count. Polite announcements at 90% and 100% of the limit only. |
| States | Below minimum, valid, near limit, over limit. |
| Hover behaviour | N/A. |
| Loading state | N/A. |
| Error state | Over limit shows an error with text, not colour alone. |
| Validation | Counts characters after trim, not bytes. |
| Animations | None. |
| Accessibility | Not announced on every keystroke. Linked to the field with `aria-describedby`. |
| Responsive behaviour | Right-aligned under the field, wraps on narrow screens. |
| Dependencies | FormField. |
| Reusability | Any limited text field. |
| Acceptance criteria | *Given* I type 1,800 characters, *then* the count shows and a polite announcement occurs once at 1,800. |

---

## 5. SubmitButton

| Field | Specification |
|---|---|
| Purpose | Send the form and show progress. |
| Description | A primary Button with `type="submit"`. Label: **Send message**. While sending: **Sending…**. |
| Location | ContactForm. |
| Inputs | `loading`, `disabled`. |
| Outputs | Submit event. |
| States | Default, hover, focus, loading, disabled. |
| Hover behaviour | Per Button. |
| Loading state | Spinner or text change, `aria-busy="true"`, width stays the same, clicks ignored. |
| Error state | N/A. The panel shows errors. |
| Validation | Not disabled while the form is merely invalid (so errors can be shown). Disabled only while sending. |
| Animations | None beyond spinner. Spinner is static text under reduced motion. |
| Accessibility | Status change announced by the form status panel. |
| Responsive behaviour | Full width on mobile. |
| Dependencies | Button. |
| Reusability | Any form. |
| Acceptance criteria | *Given* sending, *then* the button does not change width and cannot be clicked again. |

---

## 6. FormStatusPanel

| Field | Specification |
|---|---|
| Purpose | Tell the visitor what happened and what to do next (NFR-USE-06). |
| Description | A panel above the fields with variants: success, error, rate-limited, offline. |
| Location | ContactForm. |
| Inputs | `variant`, `message`, optional action (**Send another**, **Try again**, copy email). |
| Outputs | Action clicks. |
| States | Hidden, success, error, rate-limited, offline. |
| Hover behaviour | Buttons only. |
| Loading state | N/A. |
| Error state | It is the error state. |
| Validation | Messages come from content data (doc 05). |
| Animations | Fade-in. None under reduced motion. |
| Accessibility | Success uses `role="status"`. Errors use `role="alert"`. Focus moves to the success panel. Error summary links to fields. Icon plus text. |
| Responsive behaviour | Full width, scrolls into view on mobile. |
| Dependencies | Button, CopyEmailButton, Callout styles. |
| Reusability | Any async form. |
| Acceptance criteria | *Given* a successful send, *then* the panel shows `Message sent. I usually reply within 2 days.` and has focus. *Given* an error, *then* the panel offers retry and email copy. |

---

## 7. PrivacyNote

| Field | Specification |
|---|---|
| Purpose | Tell visitors how their data is used before they send (SRS-028, FR-CONT-08). |
| Description | One short paragraph under the form with a link to `/privacy`. |
| Location | Contact, directly beneath the submit button. |
| Inputs | `text` (content data), `href`. |
| Outputs | A note. |
| States | Static. |
| Hover behaviour | Link underline. |
| Loading state | N/A. |
| Error state | N/A. |
| Validation | Must match the Privacy page. Reviewed when tools change. |
| Animations | None. |
| Accessibility | Linked from the form with `aria-describedby`. Normal text contrast, not small grey. |
| Responsive behaviour | Wraps. |
| Dependencies | Privacy page. |
| Reusability | Any form. |
| Acceptance criteria | *Given* the contact form, *then* the note is visible without scrolling past the button and links to `/privacy`. |
