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
    {
      id: "free_trial",

      label: "🏋️ Gratis provträning",

      displayTitle: "Gratis provträning",

      prefill: "Gratis provträning - ",

      exampleOffer: "Testa gymmet gratis i 7 dagar",

      strategy: {
        strategyType: "low_barrier_trial",

        goal: "Få fler att prova gymmet",

        angle: "Sänk tröskeln och minska osäkerheten",

        cta: "Boka din gratis provträning idag",
      },
    },
    {
      id: "membership_offer",

      label: "🏷️ Medlemskapserbjudande",

      displayTitle: "Medlemskapserbjudande",

      prefill: "Medlemskapserbjudande - ",

      exampleOffer: "Träna för 299 kr/mån de första 3 månaderna",

      strategy: {
        strategyType: "membership_offer",

        goal: "Få fler långsiktiga medlemmar",

        angle: "Värde, regelbundenhet och investering i sig själv",

        cta: "Teckna medlemskap idag",
      },
    },

    {
      id: "pt_package",

      label: "💪 PT-paket",

      displayTitle: "PT-paket",

      prefill: "PT-paket - ",

      exampleOffer: "3 PT-pass för 999 kr",

      strategy: {
        strategyType: "expert_guidance",

        goal: "Visa värdet av personlig vägledning",

        angle: "Resultat, trygghet och individuell coachning",

        cta: "Boka ett samtal med en PT idag",
      },
    },
    {
      id: "refer_a_friend",

      label: "👥 Värva en vän",

      displayTitle: "Värva en vän",

      prefill: "Värva en vän - ",

      exampleOffer: "Både du och din vän får en gratis träningsvecka",

      strategy: {
        strategyType: "referral_offer",

        goal: "Få befintliga medlemmar att värva nya medlemmar",

        angle: "Belöning, gemenskap och att träna tillsammans",

        cta: "Tipsa en vän idag",
      },
    },
    {
      id: "new_workout",

      label: "🔥 Nytt träningspass",

      displayTitle: "Nytt träningspass",

      prefill: "Nytt träningspass - ",

      exampleOffer: "Prova vårt nya Hyrox-inspirerade pass",

      strategy: {
        strategyType: "novelty_launch",

        goal: "Få medlemmar att testa något nytt",

        angle: "Nyfikenhet, variation och motivation",

        cta: "Boka en plats på nästa pass",
      },
    },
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
