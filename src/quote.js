// Quote form rules, shared by the form and the Cloudflare function that sends the email.
export const SERVICE_IDS = ['essential', 'professional', 'care', 'custom'];

// Same order as the form, so the first error is the first field on screen.
export const FIELDS = ['name', 'business', 'email', 'phone', 'website', 'service', 'description'];
export const LIMITS = { name: 100, business: 100, email: 254, phone: 30, website: 200, service: 20, description: 1000 };
const OPTIONAL = ['phone', 'website'];

const FORMATS = {
  email: (v) => /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(v),
  phone: (v) => /^[\d\s().+-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, '')),
  website: (v) => /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(v),
  service: (v) => SERVICE_IDS.includes(v),
};

// Returns { field: 'required' | 'invalid' } for each field with a problem.
export function validateQuote(values) {
  const errors = {};
  for (const field of FIELDS) {
    const value = values[field];
    if (!value) {
      if (!OPTIONAL.includes(field)) errors[field] = 'required';
    } else if (value.length > LIMITS[field] || (FORMATS[field] && !FORMATS[field](value))) {
      errors[field] = 'invalid';
    }
  }
  return errors;
}

export function quoteMessage(values, { labels, services }) {
  return FIELDS.filter((f) => values[f])
    .map((f) => `${labels[f]}: ${f === 'service' ? services[values.service] : values[f]}`)
    .join('\n');
}

export function whatsappLink(values, t, contact) {
  const text = `${t.subject}: ${values.business}\n\n${quoteMessage(values, t)}`;
  return `${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}
