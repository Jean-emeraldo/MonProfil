export interface PendingContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  expires: number;
}

declare global {
  var __CONTACT_PENDING_INTERNAL__: Map<string, PendingContactMessage> | undefined;
}

export const pendingContactStore =
  globalThis.__CONTACT_PENDING_INTERNAL__ ??
  (globalThis.__CONTACT_PENDING_INTERNAL__ = new Map<string, PendingContactMessage>());
