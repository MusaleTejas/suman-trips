import { BUSINESS_INFO } from '../data/tripsData';

export const createWhatsAppUrl = (customText) => {
  const phone = BUSINESS_INFO.whatsappNumber; // 919096477967
  const defaultText = "Hello Suman Trips! I am interested in booking a trip. Please share more details.";
  const textToEncode = customText || defaultText;
  return `https://wa.me/${phone}?text=${encodeURIComponent(textToEncode)}`;
};

export const createBookingWhatsAppMessage = (formData) => {
  const {
    fullName,
    mobileNumber,
    email,
    pickupLocation,
    destination,
    travelDate,
    passengers,
    tripType,
    vehiclePreference,
    message
  } = formData;

  const lines = [
    `*NEW TRIP INQUIRY - SUMAN TRIPS*`,
    `--------------------------------`,
    `👤 *Name:* ${fullName || "Not provided"}`,
    `📞 *Phone:* ${mobileNumber || "Not provided"}`,
    `📧 *Email:* ${email || "Not provided"}`,
    `📍 *Pickup:* ${pickupLocation || "Pune"}`,
    `🎯 *Destination:* ${destination || "Not specified"}`,
    `📅 *Travel Date:* ${travelDate || "Immediate / Flexible"}`,
    `👥 *Passengers:* ${passengers || "1-4"}`,
    `🚗 *Trip Type:* ${tripType || "General Inquiry"}`,
    `🚘 *Vehicle Choice:* ${vehiclePreference || "Not Sure (Recommend best)"}`,
  ];

  if (message && message.trim()) {
    lines.push(`📝 *Notes:* ${message.trim()}`);
  }

  lines.push(`--------------------------------`);
  lines.push(`_Sent via Suman Trips Web Booking Engine_`);

  return createWhatsAppUrl(lines.join("\n"));
};

export const createDestinationWhatsAppMessage = (destinationName) => {
  return createWhatsAppUrl(
    `Hello Suman Trips! I would like to inquire about a cab package for *${destinationName}*. Please share available vehicles, rates, and itinerary details.`
  );
};

export const createVehicleWhatsAppMessage = (vehicleName) => {
  return createWhatsAppUrl(
    `Hello Suman Trips! I am interested in booking a *${vehicleName}* for my upcoming travel. Please share the availability and per-km / package rates.`
  );
};

export const createPuneDarshanWhatsAppMessage = (landmarkName) => {
  const base = landmarkName 
    ? `Hello Suman Trips! I want to book a Pune Darshan tour including *${landmarkName}*.`
    : `Hello Suman Trips! I would like to book a *Full-Day Pune Darshan Sightseeing Cab*.`;
  return createWhatsAppUrl(`${base} Please share package pricing and timing details.`);
};
