import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          title: "ShopiTrack Pro",
          subtitle: "Track your Shopify orders in real-time",
          orderNumber: "Order Number",
          email: "Email Address",
          trackBtn: "Track Order",
          tracking: "Tracking...",
          notFound: "Order not found. Please check your details.",
          status: "Order Status",
          shipped: "Shipped",
          pending: "Pending",
          delivered: "Delivered",
          items: "Items in your order",
          shippingTo: "Shipping To",
          recommendations: "Recommended for You",
          analytics: "Dashboard Analytics",
          searchPlaceholder: "e.g. #1001",
          emailPlaceholder: "your@email.com",
          personalizedForYou: "Based on your interest in {{item}}",
          total: "Total",
          backToSearch: "Back to Search"
        }
      },
      fr: {
        translation: {
          title: "ShopiTrack Pro",
          subtitle: "Suivez vos commandes Shopify en temps réel",
          orderNumber: "Numéro de commande",
          email: "Adresse e-mail",
          trackBtn: "Suivre la commande",
          tracking: "Suivi...",
          notFound: "Commande non trouvée.",
          status: "Statut de la commande",
          shipped: "Expédié",
          items: "Articles dans votre commande",
          shippingTo: "Expédition à",
          recommendations: "Recommandé pour vous",
          total: "Total",
          backToSearch: "Retour à la recherche"
        }
      }
    },
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
