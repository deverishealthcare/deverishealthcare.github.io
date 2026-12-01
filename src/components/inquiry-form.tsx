import { ArrowUpRight, ChevronDown, Mail, Phone, X } from "lucide-react";
import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type FormEvent } from "react";
import { company } from "@/lib/company";
import { inquiryTopics, isInquiryTopic, type InquirySelection, type InquiryTopic } from "@/lib/inquiries";

const selectionEvent = "deveris:inquiry";

type InquiryLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href" | "context"> & InquirySelection;

export function InquiryLink({ topic, context, onClick, ...props }: InquiryLinkProps) {
  return (
    <a
      {...props}
      href="#contact"
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        window.dispatchEvent(new CustomEvent<InquirySelection>(selectionEvent, { detail: { topic, context } }));
      }}
    />
  );
}

export function InquiryForm() {
  const [topic, setTopic] = useState<InquiryTopic | "">("");
  const [context, setContext] = useState("");
  const [emailDraft, setEmailDraft] = useState<string | null>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const successHeading = useRef<HTMLHeadingElement>(null);
  const resetFocus = useRef(false);

  useEffect(() => {
    const chooseTopic = (event: Event) => {
      const { topic, context } = (event as CustomEvent<InquirySelection>).detail;
      if (!isInquiryTopic(topic)) return;
      setTopic(topic);
      setContext(context ?? "");
      setEmailDraft(null);
    };
    window.addEventListener(selectionEvent, chooseTopic);
    return () => window.removeEventListener(selectionEvent, chooseTopic);
  }, []);

  useEffect(() => {
    if (emailDraft) successHeading.current?.focus({ preventScroll: true });
    if (!emailDraft && resetFocus.current) {
      resetFocus.current = false;
      nameInput.current?.focus();
    }
  }, [emailDraft]);

  function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const subject = `Website inquiry: ${String(data.topic ?? "")}`;
    const body = [
      `Name: ${String(data.name ?? "")}`,
      `Email: ${String(data.email ?? "")}`,
      `Phone: ${String(data.phone ?? "")}`,
      `Organization: ${String(data.organization ?? "")}`,
      `Topic: ${String(data.topic ?? "")}`,
      `Regarding: ${context}`,
      "",
      "Message:",
      String(data.message ?? ""),
    ].join("\n");
    const draft = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setEmailDraft(draft);
    window.location.href = draft;
  }

  if (emailDraft) {
    return (
      <div className="contact-card contact-success" role="status">
        <span className="icon-tile">
          <Mail size={30} aria-hidden="true" />
        </span>
        <h3 ref={successHeading} tabIndex={-1}>
          Your email draft is ready.
        </h3>
        <p>Your email app should open with the inquiry details. Review the draft, then send it to us.</p>
        <a className="button button-primary" href={emailDraft}>Open email draft <ArrowUpRight size={16} aria-hidden="true" /></a>
        <button
          className="button button-outline"
          type="button"
          onClick={() => {
            resetFocus.current = true;
            setEmailDraft(null);
          }}
        >
          Edit inquiry <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <form
      className="contact-card contact-form"
      onSubmit={sendInquiry}
      aria-labelledby="form-title"
    >
      <div className="form-heading">
        <h3 id="form-title">Send a Business Inquiry</h3>
        <p>Franchise, stockist, or product inquiries can be prepared as an email.</p>
      </div>

      <fieldset className="form-fields">
        <legend className="sr-only">Inquiry details</legend>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="inquiry-name">
              Full name <span aria-hidden="true">*</span>
            </label>
            <input
              ref={nameInput}
              id="inquiry-name"
              name="name"
              autoComplete="name"
              placeholder="e.g., Rajesh Sharma"
              minLength={2}
              maxLength={100}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="inquiry-email">
              Email address <span aria-hidden="true">*</span>
            </label>
            <input
              id="inquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              maxLength={254}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="inquiry-phone">
              Mobile / WhatsApp <span aria-hidden="true">*</span>
            </label>
            <div className="input-with-icon">
              <Phone size={15} aria-hidden="true" className="field-icon" />
              <input
                id="inquiry-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                maxLength={25}
                required
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="inquiry-organization">Company / Agency / District</label>
            <input
              id="inquiry-organization"
              name="organization"
              autoComplete="organization"
              placeholder="e.g., MediCare Agencies, Indore"
              maxLength={140}
            />
          </div>
          <div className="form-field form-full">
            <label htmlFor="inquiry-topic">
              Inquiry topic <span aria-hidden="true">*</span>
            </label>
            <div className="select-wrap">
              <select
                id="inquiry-topic"
                name="topic"
                required
                value={topic}
                onChange={(event) => {
                  const next = event.target.value;
                  setTopic(isInquiryTopic(next) ? next : "");
                  setContext("");
                }}
              >
                <option value="" disabled>
                  Select a topic
                </option>
                {inquiryTopics.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} aria-hidden="true" />
            </div>
          </div>
          {context && (
            <div className="form-context form-full">
              <span>
                Regarding product / category: <strong>{context}</strong>
              </span>
              <button
                type="button"
                onClick={() => setContext("")}
                aria-label="Remove selected product"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>
          )}
          <div className="form-field form-message form-full">
            <label htmlFor="inquiry-message">
              Message <span aria-hidden="true">*</span>
            </label>
            <textarea
              id="inquiry-message"
              name="message"
              placeholder="Share your requirements (e.g., target district for PCD franchise, expected volume, or questions about Qvamycin, Enzoflora, or Flowlact)..."
              minLength={10}
              maxLength={2000}
              rows={4}
              required
            />
          </div>
        </div>
        <button className="button button-primary form-submit" type="submit">
          Create email draft <ArrowUpRight size={17} aria-hidden="true" />
        </button>
      </fieldset>
      <p className="form-note">
        Commercial &amp; marketing inquiries only. Your email app opens a draft; the message is sent only after you send it.
      </p>
    </form>
  );
}
