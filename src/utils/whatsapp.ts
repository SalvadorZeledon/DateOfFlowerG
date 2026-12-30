/**
 * Builds a wa.me link. Nothing is sent automatically: the link only opens
 * WhatsApp with a prefilled message when the guest presses the button.
 */
export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const digits = phoneNumber.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);

  return digits
    ? `https://wa.me/${digits}?text=${encodedMessage}`
    : `https://wa.me/?text=${encodedMessage}`;
}
