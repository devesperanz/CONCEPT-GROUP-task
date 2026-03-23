// Translation script to automatically translate English to French
// This uses the free LibreTranslate API

const fs = require("fs");
const path = require("path");
const { fileURLToPath } = require("url");

const __dirname = path.dirname(new URL(import.meta.url, "file://").pathname);
const i18nPath = path.join(__dirname, "../lib/i18n.ts");

// English translations from your i18n file
const englishTexts = {
  selectLanguage: "Select your language",
  selectLanguageDescription:
    "This helps us display the app in your preferred language.",
  continue: "Continue",
  slide1Title: "Get Your Tickets in Seconds, No Hassles",
  slide1Description:
    "Get tickets fast and keep them ready on your phone. No long lines, no hassle",
  slide2Title: "Keep Track of Your Travel Costs",
  slide2Description:
    "Set your budget and let the app help you stay on top of your spending",
  slide3Title: "Always Know When Your Bus Arrives",
  slide3Description:
    "Check the latest schedules anytime, so you can plan your trips with confidence",
  skip: "Skip",
  next: "Next",
  back: "Back",
  getStarted: "Get started",
  welcomeUser: "Welcome, Sara",
  planTrips: "Plan your trips here",
  menu: "Menu",
  noActiveTicket: "No active ticket",
  noActiveTicketDescription:
    "When you buy tickets, you'd see them here for easy access",
  activeTickets: "Active tickets",
  seeAllTickets: "See all tickets",
  tapToReveal: "Tap here to reveal",
  todaysPlan: "Today's plan?",
  buyTickets: "Buy tickets",
  buyTicketsDescription: "Tap here to buy tickets",
  viewSchedule: "View schedule",
  viewScheduleDescription: "Tap here to view bus schedules",
  wallet: "Wallet",
  walletDescription: "Tap here for easy payments",
  ticketHistory: "Ticket history",
  ticketHistoryDescription: "Tap here to view past tickets",
  createAccount: "Create an account/ Login",
  createAccountSubtitle: "Enjoy full app benefits by joining",
  userProfile: "User profile",
  myTickets: "My tickets",
  paymentMethods: "Payment methods",
  settings: "Settings",
  helpSupport: "Help & Support",
  closeMenu: "Close menu",
};

async function translateText(text, targetLang = "fr") {
  try {
    const response = await fetch("https://libretranslate.de/translate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        q: text,
        source: "en",
        target: targetLang,
        format: "text",
      }),
    });

    const data = await response.json();
    return data.translatedText;
  } catch (error) {
    console.error(`Error translating "${text}":`, error);
    return text; // Return original if translation fails
  }
}

async function translateAll() {
  console.log("Starting translation...\n");
  const frenchTexts = {};

  for (const [key, englishText] of Object.entries(englishTexts)) {
    console.log(`Translating: ${key}`);
    const frenchText = await translateText(englishText);
    frenchTexts[key] = frenchText;
    console.log(`  EN: ${englishText}`);
    console.log(`  FR: ${frenchText}\n`);

    // Add delay to avoid rate limiting
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  console.log("\n✅ Translation complete!");
  console.log("\nFrench translations:");
  console.log(JSON.stringify(frenchTexts, null, 2));
}

translateAll();
