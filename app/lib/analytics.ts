export type AnalyticsEvent =
  | "form_start"
  | "form_submit"
  | "form_success"
  | "form_error"
  | "apply_click"
  | "institution_quote_click"
  | "whatsapp_click"
  | "syllabus_request"

export function trackEvent(_event: AnalyticsEvent): void {}
