export function skapaKampanj({
  foretag,
  tema,
  erbjudande,
  langd,
  aktivStrategi,
}) {
  let strategi = "";
  let inlagg = [];

  if (langd === "3 dagar") {
    strategi = "Lanseringen → Sista chansen";

    inlagg = [
      {
        id: "1",

        dag: "Dag 1",

        steg: "🚀 Lanseringen",

        text: `${foretag} presenterar ${tema}! ${erbjudande}`,

        bildIde: `Visa huvuderbjudandet för ${tema.toLowerCase()}`,

        hashtags: "#kampanj #erbjudande",
      },

      {
        id: "2",

        dag: "Dag 3",

        steg: "⏰ Sista chansen",

        text: `Sista chansen att ta del av ${erbjudande}!`,

        bildIde: "Visa att tiden håller på att rinna ut",

        hashtags: "#sistachansen #erbjudande",
      },
    ];
  }

  if (langd === "1 vecka") {
    strategi = "Nyheten → Värdet → Påminnelsen";

    let nyhetText = `${foretag} presenterar ${tema}. ${erbjudande}`;

    let vardeText = `Därför ska du inte missa ${erbjudande}.`;

    let paminnelseText = `Snart är det för sent att ta del av ${erbjudande}.`;

    let nyhetBild = `Bild som visar ${tema.toLowerCase()}`;

    let vardeBild = "Visa fördelarna med erbjudandet";

    let paminnelseBild = "Nedräkning eller begränsad tillgång";

    const strategyType = aktivStrategi?.strategyType;

    const strategyConfig = {
      fomo_offer: {
        nyhetBild: "Veckans pizza på nära håll",

        vardeBild: "Närbild på pizza med färska råvaror",

        paminnelseBild: "Populär pizza som snart försvinner",
      },

      bundle_upsell: {
        nyhetBild: "Familj som delar pizza runt middagsbordet",

        vardeBild: "Flera pizzor och läsk uppdukade för hela familjen",

        paminnelseBild: "Fredagsmys med pizza och familjekänsla",
      },

      event_tie_in: {
        nyhetBild: "Pizza framför en TV med sport på skärmen",

        vardeBild: "Vänner samlade med pizza under matchkväll",

        paminnelseBild:
          "Matchstart närmar sig och pizzor är redo för avhämtning",
      },
    };

    if (strategyType === "fomo_offer") {
      nyhetText = `🍕 Den här veckan har vi något extra gott!\n\n${tema}\n\n${erbjudande}\n\n${aktivStrategi.cta}`;

      vardeText = `🍕 Missa inte veckans pizza!\n\n${erbjudande}\n\nPassa på medan den finns kvar.`;

      paminnelseText = `⏰ Sista dagarna!\n\n${tema}\n\n${aktivStrategi.cta}`;
    }

    if (strategyType === "bundle_upsell") {
      nyhetText = `👨‍👩‍👧 Samla familjen och slipp matlagningen ikväll!\n\n${tema}\n\n${erbjudande}`;

      vardeText = `🍕 Perfekt för fredagsmys, filmkväll eller en enkel middag tillsammans.\n\n${erbjudande}`;

      paminnelseText = `⏰ Gör kvällen lite enklare.\n\n${aktivStrategi.cta}`;

      nyhetBild = "Familj som delar pizza runt middagsbordet";

      vardeBild = "Flera pizzor och läsk uppdukade för hela familjen";

      paminnelseBild = "Fredagsmys med pizza och familjekänsla";
    }

    if (strategyType === "event_tie_in") {
      nyhetText = `⚽ Matchkväll ikväll!\n\n${tema}\n\n${erbjudande}`;

      vardeText = `🍕 Ladda upp inför matchen med något gott att äta.\n\n${erbjudande}`;

      paminnelseText = `⏰ Beställ i god tid före avspark.\n\n${aktivStrategi.cta}`;

      nyhetBild = "Pizza framför en TV med sport på skärmen";

      vardeBild = "Vänner samlade med pizza under matchkväll";

      paminnelseBild =
        "Matchstart närmar sig och pizzor är redo för avhämtning";
    }

    inlagg = [
      {
        id: "1",
        dag: "Måndag",
        steg: "🎯 Nyheten",
        text: nyhetText,
        bildIde: nyhetBild,
        hashtags: "#kampanj",
      },

      {
        id: "2",
        dag: "Onsdag",
        steg: "💎 Värdet",
        text: vardeText,
        bildIde: vardeBild,
        hashtags: "#erbjudande",
      },

      {
        id: "3",
        dag: "Fredag",
        steg: "⏰ Påminnelsen",
        text: paminnelseText,
        bildIde: paminnelseBild,
        hashtags: "#sistachansen",
      },
    ];
  }

  if (langd === "2 veckor") {
    strategi = "Teaser → Lansering → Social proof → FAQ → Slutspurt";

    inlagg = [
      {
        id: "1",

        dag: "Dag 1",

        steg: "👀 Teasern",

        text: `Någonting stort är på väg hos ${foretag}...`,

        bildIde: `Skapa nyfikenhet kring ${tema.toLowerCase()}`,

        hashtags: "#snart #kampanj",
      },

      {
        id: "2",

        dag: "Dag 4",

        steg: "🚀 Lanseringen",

        text: `${tema} är nu här! ${erbjudande}`,

        bildIde: "Visa erbjudandet tydligt",

        hashtags: "#nyhet #erbjudande",
      },

      {
        id: "3",

        dag: "Dag 7",

        steg: "⭐ Social proof",

        text: `Många har redan upptäckt ${tema}!`,

        bildIde: "Visa kund eller produkt i användning",

        hashtags: "#kundfavorit #rekommenderat",
      },

      {
        id: "4",

        dag: "Dag 11",

        steg: "💡 FAQ / Värde",

        text: `Här är varför ${erbjudande} är värt att prova.`,

        bildIde: "Förklara fördelarna tydligt",

        hashtags: "#tips #värde",
      },

      {
        id: "5",

        dag: "Dag 14",

        steg: "⏰ Slutspurt",

        text: `Sista chansen att ta del av ${erbjudande}!`,

        bildIde: "Visa att kampanjen snart tar slut",

        hashtags: "#sistachansen #kampanj",
      },
    ];
  }

  return {
    id: Date.now().toString(),

    namn: `${tema} – ${foretag}`,

    foretag,

    tema,

    erbjudande,

    langd,

    strategi,

    skapadDatum: new Date().toISOString(),

    inlagg,
  };
}
