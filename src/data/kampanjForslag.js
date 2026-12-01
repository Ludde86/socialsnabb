export const kampanjForslag = {
  Pizzeria: [
    {
      id: "weekly_pizza",
      label: "🍕 Veckans pizza",
      displayTitle: "Veckans pizza",
      prefill: "Veckans pizza - ",
      exampleOffer: "Vesuvio för 99 kr",

      strategy: {
        strategyType: "fomo_offer",
        goal: "Driva försäljning på veckans pizza",
        angle: "Smak, nygräddat och begränsad tid",
        cta: "Passa på innan veckan är slut",
      },
    },

    {
      id: "daily_lunch",
      label: "🥗 Dagens lunch",
      displayTitle: "Dagens lunch",
      prefill: "Dagens lunch - ",
      exampleOffer: "Lunch inklusive dryck för 119 kr",

      strategy: {
        strategyType: "daily_offer",
        goal: "Locka fler lunchgäster idag",
        angle: "Snabbt, prisvärt och smidigt under arbetsdagen",
        cta: "Välkommen in på lunch eller ring och förbeställ",
      },
    },

    {
      id: "family_bundle",
      label: "👨‍👩‍👧 Familjepaket",
      displayTitle: "Familjepaket",
      prefill: "Familjepaket - ",
      exampleOffer: "2 valfria pizzor och läsk för 249 kr",

      strategy: {
        strategyType: "bundle_upsell",
        goal: "Öka snittordervärdet",
        angle: "Gemenskap, bekvämlighet och att slippa laga mat",
        cta: "Beställ familjepaketet idag",
      },
    },

    {
      id: "match_night",
      label: "⚽ Matchkväll",
      displayTitle: "Matchkväll",
      prefill: "Matchkväll - ",
      exampleOffer: "15% rabatt före avspark",

      strategy: {
        strategyType: "event_tie_in",
        goal: "Driva försäljning inför ett event",
        angle:
          "Uppladdning, stämning, gemenskap och att ha maten redo före avspark",
        cta: "Beställ innan avspark",
      },
    },

    {
      id: "new_menu",
      label: "🔥 Ny meny",
      displayTitle: "Ny meny",
      prefill: "Ny meny - ",
      exampleOffer: "Gratis dryck vid köp av nyheten",

      strategy: {
        strategyType: "novelty_launch",
        goal: "Få kunder att prova något nytt",
        angle: "Nyfikenhet, nyheter och spännande smaker",
        cta: "Kom in och testa nyheterna idag",
      },
    },
  ],
  Gym: [
    "🏋️ Gratis provträning",
    "🏷️ Medlemskapserbjudande",
    "💪 PT-paket",
    "👥 Värva en vän",
    "🔥 Nytt träningspass",
  ],
  Kafé: [
    "☕ Dagens fika",
    "🥐 Frukost & lunch",
    "🍰 Säsongens bakverk",
    "🥞 Helgbrunch",
    "🎂 Tårtor & catering",
  ],
  Frisör: [
    "⏰ Sista-minuten-tider",
    "✨ Före & efter",
    "☀️ Säsongens look",
    "🎓 Bal, student & bröllop",
    "🧴 Produkterbjudande",
  ],
};
