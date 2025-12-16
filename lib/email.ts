const TONE_TEMPLATES = {
  friendly: {
    subject: "Quick reminder about invoice #{{invoice_number}}",
    opening: "Hi {{customer_name}},\n\nHope you're doing well! Just a friendly reminder",
    closing: "No rush if you're already on it - just wanted to make sure this didn't slip through the cracks.\n\nThanks so much!",
  },
  professional: {
    subject: "Payment reminder: Invoice #{{invoice_number}} - {{amount}}",
    opening: "Dear {{customer_name}},\n\nThis is a reminder",
    closing: "Please let me know if you have any questions or need any additional information.\n\nBest regards,",
  },
  firm: {
    subject: "Overdue: Invoice #{{invoice_number}} requires immediate attention",
    opening: "Dear {{customer_name}},\n\nI'm following up regarding",
    closing: "I would appreciate your prompt attention to this matter. Please reply to this email if there are any issues with the payment.\n\nRegards,",
  },
  final: {
    subject: "Final Notice: Invoice #{{invoice_number}} - Action Required",
    opening: "Dear {{customer_name}},\n\nThis is a final reminder",
    closing: "Please settle this invoice within the next 48 hours to avoid any further action.\n\nRegards,",
  },
};

export type Tone = 'friendly' | 'professional' | 'firm' | 'final';

export interface InvoiceDetails {
  invoice_number: string;
  customer_name: string;
  amount: string;
  due_date: string;
  days_overdue: number;
  sender_name: string;
}

export function generateReminderEmail(tone: Tone, details: InvoiceDetails) {
  const template = TONE_TEMPLATES[tone];

  let subject = template.subject
    .replace('{{invoice_number}}', details.invoice_number)
    .replace('{{amount}}', details.amount);

  let body = template.opening
    .replace('{{customer_name}}', details.customer_name);

  // Add the core message based on days overdue
  if (details.days_overdue <= 0) {
    body += ` that invoice #${details.invoice_number} for ${details.amount} is due on ${details.due_date}.`;
  } else {
    body += ` that invoice #${details.invoice_number} for ${details.amount} is now ${details.days_overdue} days past due (originally due ${details.due_date}).`;
  }

  body += "\n\n";
  body += template.closing;
  body += "\n" + details.sender_name;

  return { subject, body };
}

export function getDayTone(dayNumber: number): Tone {
  switch (dayNumber) {
    case 7: return 'friendly';
    case 14: return 'professional';
    case 21: return 'firm';
    case 30: return 'final';
    default: return 'professional';
  }
}
