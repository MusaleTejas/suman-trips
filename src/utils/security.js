/**
 * Security & Data Sanitization Utility for SUMAN TRIPS
 * Protects user inputs against XSS, SQL/Command Injection patterns, and Spam Bots.
 */

// Escape HTML special characters to prevent Cross-Site Scripting (XSS)
export function sanitizeHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
    .replace(/\//g, '&#x2F;');
}

// Clean and sanitize raw user input
export function sanitizeInput(input, maxLength = 250) {
  if (typeof input !== 'string') return '';
  
  // 1. Strip all HTML/XML tags and script content
  let cleaned = input.replace(/<[^>]*>/g, '');
  
  // 2. Remove null bytes and invisible control characters (except standard newlines)
  cleaned = cleaned.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  
  // 3. Trim extra whitespace
  cleaned = cleaned.trim();
  
  // 4. Enforce strict max length
  if (maxLength && cleaned.length > maxLength) {
    cleaned = cleaned.substring(0, maxLength);
  }
  
  return cleaned;
}

// Deep sanitization of form objects
export function sanitizeFormObject(obj, fieldLimits = {}) {
  const sanitized = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      const limit = fieldLimits[key] || 250;
      sanitized[key] = sanitizeInput(value, limit);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
}

// SQL Injection & Malicious Pattern Detector
const SQLI_PATTERNS = [
  /(\b(SELECT|UNION|INSERT|UPDATE|DELETE|DROP|ALTER|EXEC|EXECUTE|TRUNCATE)\b)/i,
  /(--|;|\/\*|\*\/)/,
  /(\bOR\b|\bAND\b)\s+['"\d\w]+\s*=\s*['"\d\w]+/i,
  /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
  /javascript:/i,
  /onerror\s*=/i,
  /onload\s*=/i
];

export function isSuspiciousPayload(str) {
  if (typeof str !== 'string') return false;
  return SQLI_PATTERNS.some(pattern => pattern.test(str));
}

// Strict Indian Mobile Number Validator (10 digits starting with 6, 7, 8, or 9)
export function validateIndianMobile(mobile) {
  if (!mobile) return false;
  const digits = mobile.replace(/\D/g, '').slice(-10);
  return /^[6-9]\d{9}$/.test(digits);
}

// Strict Email Validator
export function validateEmail(email) {
  if (!email) return true; // Optional field
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim());
}

// Client-Side Rate Limiter / Anti-Bot Throttling (Cooldown Protection)
export function checkSubmissionRateLimit(actionKey = 'booking_submit', maxAttempts = 3, cooldownSeconds = 120) {
  try {
    const storageKey = `st_sec_rate_${actionKey}`;
    const now = Date.now();
    const stored = JSON.parse(sessionStorage.getItem(storageKey) || '{"timestamps":[]}');
    
    // Filter timestamps within current window
    const windowMs = cooldownSeconds * 1000;
    const validTimestamps = stored.timestamps.filter(ts => now - ts < windowMs);
    
    if (validTimestamps.length >= maxAttempts) {
      const oldestAttempt = validTimestamps[0];
      const remainingSeconds = Math.ceil((windowMs - (now - oldestAttempt)) / 1000);
      return {
        allowed: false,
        remainingSeconds: remainingSeconds > 0 ? remainingSeconds : 1
      };
    }
    
    validTimestamps.push(now);
    sessionStorage.setItem(storageKey, JSON.stringify({ timestamps: validTimestamps }));
    return { allowed: true, remainingSeconds: 0 };
  } catch (e) {
    // If sessionStorage is unavailable, fail open safely
    return { allowed: true, remainingSeconds: 0 };
  }
}
