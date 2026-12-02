export function skapaKampanj({
  foretag,
  tema,
  erbjudande,
  langd,
  aktivStrategi,
  aktivQuickAction,
}) {
  let strategi = "";
  let inlagg = [];

  const titel = aktivQuickAction?.displayTitle || tema;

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
      nyhetText = `⚽ Matchkväll ikväll!\n\nLadda upp inför avspark med vårt erbjudande:\n\n${erbjudande}`;

      vardeText = `🍕 Ladda upp inför matchen med något gott att äta.\n\n${erbjudande}`;

      paminnelseText = `⏰ Beställ i god tid före avspark.\n\n${aktivStrategi.cta}`;

      nyhetBild = "Pizza framför en TV med sport på skärmen";

      vardeBild = "Vänner samlade med pizza under matchkväll";

      paminnelseBild =
        "Matchstart närmar sig och pizzor är redo för avhämtning";
    }

    if (strategyType === "daily_offer") {
      nyhetText = `🥗 Dagens lunch är serverad!\n\n${erbjudande}`;

      vardeText = `🍽️ En prisvärd och smidig lunch mitt i dagen.\n\n${erbjudande}`;

      paminnelseText = `⏰ Passa på innan lunchen är slut.\n\n${aktivStrategi.cta}`;

      nyhetBild = "Dagens lunch upplagd och serveringsklar";

      vardeBild = "Lunchgäst som äter dagens lunch";

      paminnelseBild = "Nyserverad lunch redo att hämtas";
    }

    if (strategyType === "novelty_launch") {
      nyhetText = `🔥 Något nytt har landat på menyn!\n\n${erbjudande}`;

      vardeText = `🍕 Upptäck nya smaker och hitta en ny favorit.\n\n${erbjudande}`;

      paminnelseText = `👀 Har du testat nyheten än?\n\n${aktivStrategi.cta}`;

      nyhetBild = "Ny pizza eller ny rätt presenterad på ett lockande sätt";

      vardeBild = "Närbild på nya ingredienser och smaker";

      paminnelseBild = "Gäst som provar en av menyens nyheter";
    }

    if (strategyType === "low_barrier_trial") {
      nyhetText = `🏋️ Testa gymmet utan kostnad!\n\n${erbjudande}`;

      vardeText = `💪 Ett perfekt sätt att känna efter om gymmet passar dig.\n\n${erbjudande}`;

      paminnelseText = `✅ Ingen press, inget krav.\n\n${aktivStrategi.cta}`;

      nyhetBild = "Person som provar gymutrustning för första gången";

      vardeBild = "Ljus och välkomnande gymmiljö med tränande medlemmar";

      paminnelseBild = "Reception eller entré som välkomnar nya besökare";
    }

    if (strategyType === "membership_offer") {
      nyhetText = `🏷️ Gör en investering i dig själv!\n\n${erbjudande}`;

      vardeText = `💪 Regelbunden träning ger resultat över tid.\n\n${erbjudande}`;

      paminnelseText = `🔥 Börja din träningsresa idag.\n\n${aktivStrategi.cta}`;

      nyhetBild = "Person som tränar målmedvetet på gym";

      vardeBild = "Gymmedlem som använder flera olika träningsstationer";

      paminnelseBild = "Motiverande gymmiljö med fokus på långsiktiga resultat";
    }

    if (strategyType === "referral_offer") {
      nyhetText = `👥 Träning blir roligare tillsammans!\n\n${erbjudande}`;

      vardeText = `🤝 Tipsa en vän och ta del av förmånen tillsammans.\n\n${erbjudande}`;

      paminnelseText = `🎁 Ta chansen att belöna både dig själv och en vän.\n\n${aktivStrategi.cta}`;

      nyhetBild = "Två personer som tränar tillsammans på gym";

      vardeBild = "Vänner som peppar varandra under träning";

      paminnelseBild = "Två gymmedlemmar som checkar in tillsammans";
    }

    if (strategyType === "expert_guidance") {
      nyhetText = `💪 Nå dina mål snabbare med personlig coachning!\n\n${erbjudande}`;

      vardeText = `🎯 Få en plan anpassad efter just dina mål och förutsättningar.\n\n${erbjudande}`;

      paminnelseText = `🚀 Ta nästa steg i din träning.\n\n${aktivStrategi.cta}`;

      nyhetBild = "PT som instruerar en medlem under träning";

      vardeBild = "Personlig tränare som visar teknik och upplägg";

      paminnelseBild = "Träningspass med fokus på individuella resultat";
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
