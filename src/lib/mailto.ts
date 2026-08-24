import { SITE } from "@/lib/constants";
import { formatPhoneNumber, getCountryLabel } from "@/lib/countries";

const DIVIDER = "------------------------------------------------------------";

function formatField(label: string, value: string) {
  return `${label.padEnd(16)} ${value}`;
}

function appendSenderFooter(body: string, name: string, phone?: string) {
  return [
    body,
    "",
    DIVIDER,
    "SENDER CONTACT",
    DIVIDER,
    "",
    formatField("Name:", name),
    formatField("Phone:", phone?.trim() || "Not provided"),
  ].join("\n");
}

export type GmailComposeResult = {
  opened: boolean;
  url: string;
};

/** Build Gmail web compose URL — no authuser so the user can pick their account. */
export function buildGmailComposeUrl(
  subject: string,
  body: string,
  to = SITE.email,
) {
  const url = new URL("https://mail.google.com/mail/");
  url.searchParams.set("view", "cm");
  url.searchParams.set("fs", "1");
  url.searchParams.set("to", to);
  url.searchParams.set("su", subject);
  url.searchParams.set("body", body);
  return url.toString();
}

/**
 * Open Gmail compose in a new tab/window so the user can choose which Google
 * account to send from. Falls back to same-tab navigation if popups are blocked.
 */
export function openGmailCompose(
  subject: string,
  body: string,
  to = SITE.email,
): GmailComposeResult {
  const url = buildGmailComposeUrl(subject, body, to);

  const popup = window.open(url, "_blank");
  const opened = popup !== null;

  if (!opened) {
    window.location.assign(url);
  }

  return { opened, url };
}

export function buildContactEmailSubject(name: string, requestLabel: string) {
  return `QA Inquiry — ${name} — ${requestLabel}`;
}

export function buildBookingEmailSubject(fullName: string, packageName: string) {
  return `Booking Request — ${fullName} — ${packageName}`;
}

export function buildContactEmailBody(data: {
  name: string;
  country: string;
  phone: string;
  company: string;
  requestLabel: string;
  message: string;
}) {
  const formattedPhone = formatPhoneNumber(data.country, data.phone);

  const body = [
    `Hello ${SITE.name.split(" ")[0]},`,
    "",
    "I would like to get in touch regarding QA services. Please find my details below.",
    "",
    DIVIDER,
    "CONTACT DETAILS",
    DIVIDER,
    "",
    formatField("Full Name:", data.name),
    formatField("Country:", getCountryLabel(data.country)),
    formatField("Phone:", formattedPhone),
    formatField("Company:", data.company || "Not provided"),
    formatField("Request Type:", data.requestLabel),
    "",
    DIVIDER,
    "MESSAGE",
    DIVIDER,
    "",
    data.message,
    "",
    DIVIDER,
    "",
    "Submitted via portfolio website contact form.",
  ].join("\n");

  return appendSenderFooter(body, data.name, formattedPhone);
}

export function buildBookingEmailBody(data: {
  packageName: string;
  fullName: string;
  country: string;
  phone: string;
  email: string;
  requirements: string;
  workMethodology: string;
}) {
  const formattedPhone = formatPhoneNumber(data.country, data.phone);

  const body = [
    `Hello ${SITE.name.split(" ")[0]},`,
    "",
    "I would like to book a service. Please find my request details below.",
    "",
    DIVIDER,
    "BOOKING DETAILS",
    DIVIDER,
    "",
    formatField("Package:", data.packageName),
    formatField("Full Name:", data.fullName),
    formatField("Country:", getCountryLabel(data.country)),
    formatField("Phone:", formattedPhone),
    formatField("Email:", data.email),
    "",
    DIVIDER,
    "REQUIREMENTS",
    DIVIDER,
    "",
    data.requirements,
    "",
    DIVIDER,
    "WORK METHODOLOGY / JOB DETAILS",
    DIVIDER,
    "",
    data.workMethodology,
    "",
    DIVIDER,
    "",
    "Submitted via portfolio website booking form.",
  ].join("\n");

  return appendSenderFooter(body, data.fullName, formattedPhone);
}
