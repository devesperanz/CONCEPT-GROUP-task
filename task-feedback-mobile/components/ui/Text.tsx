import { Text as RNText, TextProps as RNTextProps } from "react-native";
import { useLanguage } from "@/lib/LanguageContext";

export function Text({ children, ...props }: RNTextProps) {
  const { t, language } = useLanguage();

  if (typeof children === "string" && language !== "en") {
    const translated = getTranslation(children, t);
    return <RNText {...props}>{translated}</RNText>;
  }

  return <RNText {...props}>{children}</RNText>;
}

function getTranslation(text: string, t: (key: string) => string): string {
  const map: Record<string, string> = {
    // Language selection screen
    "Select your language": "selectLanguage",
    "This helps us display the app in your preferred language.": "selectLanguageDescription",
    "Continue": "continue",

    // Intro screens
    "Get Your Tickets in Seconds, No Hassles": "slide1Title",
    "Get tickets fast and keep them ready on your phone. No long lines, no hassle": "slide1Description",
    "Keep Track of Your Travel Costs": "slide2Title",
    "Set your budget and let the app help you stay on top of your spending": "slide2Description",
    "Always Know When Your Bus Arrives": "slide3Title",
    "Check the latest schedules anytime, so you can plan your trips with confidence": "slide3Description",
    "Skip": "skip",
    "Next": "next",
    "Back": "back",
    "Get started": "getStarted",

    // Home screen
    "Welcome, Sara": "welcomeUser",
    "Plan your trips here": "planTrips",
    "Menu": "menu",
    "No active ticket": "noActiveTicket",
    "When you buy tickets, you'd see them here for easy access": "noActiveTicketDescription",
    "Active tickets": "activeTickets",
    "See all tickets": "seeAllTickets",
    "Tap here to reveal": "tapToReveal",
    "Today's plan?": "todaysPlan",

    // Quick actions
    "Buy tickets": "buyTickets",
    "Tap here to buy tickets": "buyTicketsDescription",
    "View schedule": "viewSchedule",
    "Tap here to view bus schedules": "viewScheduleDescription",
    "Wallet": "wallet",
    "Tap here for easy payments": "walletDescription",
    "Ticket history": "ticketHistory",
    "Tap here to view past tickets": "ticketHistoryDescription",

    // Menu items
    "Create an account/ Login": "createAccount",
    "Enjoy full app benefits by joining": "createAccountSubtitle",
    "User profile": "userProfile",
    "My tickets": "myTickets",
    "Payment methods": "paymentMethods",
    "Settings": "settings",
    "Help & Support": "helpSupport",
    "Close menu": "closeMenu",
  };

  const key = map[text];
  return key ? t(key) : text;
}
