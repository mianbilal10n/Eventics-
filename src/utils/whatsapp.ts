import { BusinessConfig } from '../config/businessConfig';

export interface WhatsAppAnalyticsDetail {
  source: string;
  context?: string;
  timestamp: string;
}

export function trackWhatsAppClick(source: string, context?: string): void {
  const detail: WhatsAppAnalyticsDetail = {
    source,
    context,
    timestamp: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('eventics:whatsapp_click', { detail }));
    const dataLayer = (window as unknown as { dataLayer?: unknown[] }).dataLayer;
    if (Array.isArray(dataLayer)) {
      dataLayer.push({
        event: 'whatsapp_inquiry_click',
        inquiry_source: source,
        inquiry_context: context || 'general',
      });
    }
  }
}

export function buildWhatsAppHref(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `${BusinessConfig.whatsappUrl}?text=${encoded}`;
}

export function getContextualWhatsAppMessage(topic?: string, isUrdu = false): string {
  if (!topic) {
    return isUrdu
      ? 'السلام علیکم Eventics! میں اپنی آنے والی تقریب کی سجاوٹ اور تفصیلات کے بارے میں بات کرنا چاہتا ہوں۔'
      : 'Assalam-o-Alaikum Eventics! I would like to inquire about event planning and decoration for an upcoming celebration.';
  }

  const lower = topic.toLowerCase();
  if (lower.includes('mehndi')) {
    return isUrdu
      ? 'السلام علیکم Eventics! میں مہندی کی تقریب کی سجاوٹ اور اسٹائلنگ کے بارے میں معلومات لینا چاہتا ہوں۔'
      : 'Assalam-o-Alaikum Eventics! I would like to inquire about Mehndi decoration and styling concepts for an upcoming celebration.';
  }
  if (lower.includes('mayun')) {
    return isUrdu
      ? 'السلام علیکم Eventics! میں مایوں کی سجاوٹ کے بارے میں تفصیلات جاننا چاہتا ہوں۔'
      : 'Assalam-o-Alaikum Eventics! I would like to inquire about Mayun decoration concepts for an upcoming family gathering.';
  }
  if (lower.includes('nikkah')) {
    return isUrdu
      ? 'السلام علیکم Eventics! میں نکاح کی تقریب کی سجاوٹ کے بارے میں بات کرنا چاہتا ہوں۔'
      : 'Assalam-o-Alaikum Eventics! I would like to inquire about Nikkah ceremony decoration and floral styling.';
  }
  if (lower.includes('barat') || lower.includes('walima')) {
    return isUrdu
      ? `السلام علیکم Eventics! میں ${topic} کی سجاوٹ کے حوالے سے معلومات حاصل کرنا چاہتا ہوں۔`
      : `Assalam-o-Alaikum Eventics! I would like to inquire about ${topic} styling, stage concepts, and decoration details.`;
  }
  if (lower.includes('engagement')) {
    return isUrdu
      ? 'السلام علیکم Eventics! میں منگنی کی تقریب کی سجاوٹ کے بارے میں رابطہ کر رہا ہوں۔'
      : 'Assalam-o-Alaikum Eventics! I would like to inquire about Engagement decoration and backdrop styling.';
  }
  if (lower.includes('birthday')) {
    return isUrdu
      ? 'السلام علیکم Eventics! میں سالگرہ کی تقریب کی سجاوٹ کے بارے میں معلومات چاہتا ہوں۔'
      : 'Assalam-o-Alaikum Eventics! I would like to inquire about Birthday decoration and custom theme styling.';
  }

  return isUrdu
    ? `السلام علیکم Eventics! میں "${topic}" کے حوالے سے تفصیلات اور مشاورت کے لیے رابطہ کر رہا ہوں۔`
    : `Assalam-o-Alaikum Eventics! I would like to inquire about "${topic}" for an upcoming celebration.`;
}

export interface PlannerSubmission {
  eventType: string;
  eventDate: string;
  guestCount: string;
  eventStyle: string;
  fullName: string;
  phoneNumber: string;
  cityOrVenue: string;
  additionalNotes: string;
}

export function buildPlannerWhatsAppMessage(data: PlannerSubmission, isUrdu = false): string {
  if (isUrdu) {
    return [
      'السلام علیکم Eventics!',
      'میں اپنی تقریب کی تفصیلات شیئر کر رہا ہوں:',
      `• تقریب کی قسم: ${data.eventType}`,
      `• متوقع تاریخ: ${data.eventDate || 'ابھی طے نہیں'}`,
      `• مہمانوں کی تعداد: ${data.guestCount}`,
      `• پسندیدہ انداز: ${data.eventStyle}`,
      `• نام: ${data.fullName}`,
      `• فون نمبر: ${data.phoneNumber}`,
      `• شہر یا مقام: ${data.cityOrVenue || 'ابھی طے نہیں'}`,
      data.additionalNotes ? `• مزید تفصیلات: ${data.additionalNotes}` : '',
      'براہ کرم اس تقریب کے حوالے سے رہنمائی فرمائیں۔ شکریہ!',
    ]
      .filter(Boolean)
      .join('\n');
  }

  return [
    'Assalam-o-Alaikum Eventics!',
    'I would like to inquire about styling and decoration for an upcoming celebration:',
    `• Event Type: ${data.eventType}`,
    `• Event Date: ${data.eventDate || 'To be confirmed'}`,
    `• Estimated Guests: ${data.guestCount}`,
    `• Preferred Style: ${data.eventStyle}`,
    `• Full Name: ${data.fullName}`,
    `• Phone Number: ${data.phoneNumber}`,
    `• City / Venue: ${data.cityOrVenue || 'To be confirmed'}`,
    data.additionalNotes ? `• Additional Notes: ${data.additionalNotes}` : '',
    'Looking forward to discussing this celebration with you.',
  ]
    .filter(Boolean)
    .join('\n');
}

export function downloadEventICS(data: {
  eventType: string;
  eventDate: string;
  eventStyle: string;
  cityOrVenue: string;
}): void {
  if (!data.eventDate) return;
  const dateCompact = data.eventDate.replace(/-/g, '');
  const nextDayDate = new Date(`${data.eventDate}T00:00:00`);
  nextDayDate.setDate(nextDayDate.getDate() + 1);
  const nextDayCompact = nextDayDate.toISOString().slice(0, 10).replace(/-/g, '');
  const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const summary = `Eventics Celebration — ${data.eventType}`;
  const description = `Planned Celebration with Eventics\\nStyle: ${data.eventStyle || 'Custom'}\\nWhatsApp: +92 307 0222110`;
  const location = data.cityOrVenue || 'Venue to be confirmed';

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Eventics//Event Planner//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:eventics-${dateCompact}-${Date.now()}@eventics`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART;VALUE=DATE:${dateCompact}`,
    `DTEND;VALUE=DATE:${nextDayCompact}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `eventics-${data.eventType.toLowerCase().replace(/\s+/g, '-')}-${dateCompact}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
