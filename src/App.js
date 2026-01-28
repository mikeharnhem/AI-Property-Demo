import React, { useState, useRef, useEffect } from 'react';

const T = {
  nl: { title: "AI Property", subtitle: "Vastgoed Assistent", welcome: "Welkom bij AI Property", welcomeText: "Selecteer een module om te beginnen met uw vastgoedvraag.", back: "← Terug", module: "Module", examples: "Voorbeelden", history: "Geschiedenis", download: "📄 Rapport", placeholder: "Typ of spreek uw vraag in...", send: "Verstuur", footer: "AI Property Demo | Nxt Era Solutions | © 2025", listening: "Luisteren...", micTitle: "Klik om te spreken", aiGen: "AI genereert...", speechNotSupported: "Spraak niet ondersteund in deze browser" },
  en: { title: "AI Property", subtitle: "Real Estate Assistant", welcome: "Welcome to AI Property", welcomeText: "Select a module to start with your real estate question.", back: "← Back", module: "Module", examples: "Examples", history: "History", download: "📄 Report", placeholder: "Type or speak your question...", send: "Send", footer: "AI Property Demo | Nxt Era Solutions | © 2025", listening: "Listening...", micTitle: "Click to speak", aiGen: "AI generating...", speechNotSupported: "Speech not supported in this browser" }
};

const modules = {
  valuation: { icon: '💰', name: { nl: 'Waardebepaling', en: 'Valuation' }, desc: { nl: 'AI-taxatie en prijsanalyse', en: 'AI appraisal and price analysis' },
    ex: { nl: ['Wat is mijn woning waard?', 'Vergelijk prijzen in mijn buurt', 'Hoeveel stijgt mijn huis in waarde?', 'Impact van renovatie op waarde'], en: ['What is my home worth?', 'Compare prices in my area', 'How much will my house increase?', 'Impact of renovation on value'] }},
  search: { icon: '🔍', name: { nl: 'Zoeken & Matching', en: 'Search & Matching' }, desc: { nl: 'Vind je droomhuis', en: 'Find your dream home' },
    ex: { nl: ['Zoek woningen tot €400.000', 'Appartementen in Amsterdam', 'Huizen met tuin en 3 slaapkamers', 'Woningen dicht bij station'], en: ['Search homes up to €400,000', 'Apartments in Amsterdam', 'Houses with garden and 3 bedrooms', 'Homes close to train station'] }},
  description: { icon: '📝', name: { nl: 'Woningbeschrijving', en: 'Property Description' }, desc: { nl: 'Genereer aantrekkelijke teksten', en: 'Generate compelling texts' },
    ex: { nl: ['Schrijf beschrijving voor appartement', 'Maak Funda-tekst voor vrijstaand huis', 'Beschrijf de buurt en voorzieningen', 'Vertaal beschrijving naar Engels'], en: ['Write description for apartment', 'Create Funda text for detached house', 'Describe neighborhood and amenities', 'Translate description to Dutch'] }},
  viewing: { icon: '📅', name: { nl: 'Bezichtigingen', en: 'Viewings' }, desc: { nl: 'Plan en beheer bezichtigingen', en: 'Schedule and manage viewings' },
    ex: { nl: ['Plan een bezichtiging', 'Beschikbare tijdslots deze week', 'Bevestig bezichtiging per mail', 'Annuleer mijn afspraak'], en: ['Schedule a viewing', 'Available time slots this week', 'Confirm viewing by email', 'Cancel my appointment'] }},
  bidding: { icon: '🎯', name: { nl: 'Biedingsproces', en: 'Bidding Process' }, desc: { nl: 'Biedingen en onderhandeling', en: 'Bids and negotiation' },
    ex: { nl: ['Wat is een goed bod?', 'Analyseer de biedingen', 'Advies voor overbieden', 'Voorwaarden voor mijn bod'], en: ['What is a good bid?', 'Analyze the bids', 'Advice for overbidding', 'Conditions for my bid'] }},
  documents: { icon: '📋', name: { nl: 'Documenten', en: 'Documents' }, desc: { nl: 'Contracten en papierwerk', en: 'Contracts and paperwork' },
    ex: { nl: ['Genereer koopakte', 'Checklist voor overdracht', 'Wat heb ik nodig voor de notaris?', 'Uitleg eigendomsakte'], en: ['Generate purchase deed', 'Checklist for transfer', 'What do I need for the notary?', 'Explain property deed'] }}
};

const R = {
  nl: {
    valuation: { waard: `**Waardebepaling uw woning** 🏠\n\n*AI analyseert marktgegevens...*\n\n📊 **Geschatte waarde:** €425.000 - €465.000\n\n**Onderbouwing:**\n• Vergelijkbare verkopen buurt: €445.000 gem.\n• Prijsstijging regio: +11,5% YoY\n• Woningtype correctie: +2%\n• Staat onderhoud: Goed\n\n**Marktindicatie:**\n• Krapte-indicator: 2,1 (zeer krap)\n• Gem. verkooptijd: 27 dagen\n• 71% verkocht boven vraagprijs\n\n💡 *Advies: In huidige markt kunt u uitgaan van de hogere range.*`, vergelijk: `**Prijsvergelijking buurt** 📊\n\n**Recente verkopen (3 maanden):**\n\n🏠 Voorbeeldstraat 12\n€458.000 | 95m² | €4.821/m²\n\n🏠 Voorbeeldstraat 28\n€442.000 | 88m² | €5.023/m²\n\n🏠 Parallelweg 5\n€475.000 | 102m² | €4.657/m²\n\n**Gemiddeld in uw buurt:**\n• Prijs per m²: €4.834\n• Verkooptijd: 24 dagen\n• Overbod: gemiddeld 5,2%`, stijgt: `**Waardeontwikkeling prognose** 📈\n\n**Verwachte waarde over:**\n• 6 maanden: +3-4% (€437.000 - €483.000)\n• 12 maanden: +5-7% (€446.000 - €497.000)\n• 24 maanden: +8-12% (€459.000 - €521.000)\n\n**Factoren:**\n✅ Aanhoudende krapte\n✅ Dalende hypotheekrente\n✅ Stijgende lonen\n⚠️ Onzeker: nieuwbouwproductie\n\n*Gebaseerd op NVM en Rabobank prognoses*`, renovatie: `**Impact renovatie op waarde** 🔧\n\n**Geschatte waardevermeerdering:**\n\n| Renovatie | Kosten | Waardestijging |\n|-----------|--------|----------------|\n| Keuken nieuw | €15.000 | +€20.000-25.000 |\n| Badkamer | €10.000 | +€12.000-18.000 |\n| Dakisolatie | €8.000 | +€10.000-15.000 |\n| Zonnepanelen | €6.000 | +€8.000-12.000 |\n| Energielabel A | €25.000 | +€35.000-45.000 |\n\n💡 *Beste ROI: Energielabel verbetering en keuken*` },
    search: { zoek: `**Zoekresultaten tot €400.000** 🔍\n\n*AI doorzoekt 28.000 woningen...*\n\n**12 matches gevonden:**\n\n🏠 **Appartement Centrum**\n€385.000 | 72m² | 2 slk | Energielabel B\n⭐ 94% match met uw profiel\n\n🏠 **Hoekwoning Oost**\n€399.000 | 95m² | 3 slk | Tuin 45m²\n⭐ 89% match met uw profiel\n\n🏠 **Bovenwoning Zuid**\n€375.000 | 68m² | 2 slk | Dakterras\n⭐ 85% match met uw profiel\n\n📱 *Wilt u alerts ontvangen voor nieuwe woningen?*`, amsterdam: `**Appartementen Amsterdam** 🏙️\n\n**Marktoverzicht:**\n• Gemiddelde prijs: €525.000\n• Prijs per m²: €7.200\n• Aanbod: 1.850 woningen\n\n**Top 3 wijken voor uw budget:**\n\n1️⃣ **Noord** - Opkomend, goed bereikbaar\n   Gem. €4.800/m² | Score: 8.2\n\n2️⃣ **Nieuw-West** - Veel voorzieningen\n   Gem. €5.100/m² | Score: 7.9\n\n3️⃣ **Zuidoost** - Ruime appartementen\n   Gem. €4.500/m² | Score: 7.6`, tuin: `**Woningen met tuin & 3 slaapkamers** 🏡\n\n*Filtering op uw criteria...*\n\n**8 woningen gevonden:**\n\n✅ Alle met minimaal 3 slaapkamers\n✅ Alle met tuin (gem. 65m²)\n✅ Prijsrange: €385.000 - €525.000\n\n**Aanbeveling #1:**\nTussenwoning Buitenveldert\n€465.000 | 112m² | Tuin 80m²\nLoopafstand school en supermarkt\n\n📅 *Wilt u een bezichtiging inplannen?*`, station: `**Woningen nabij station** 🚉\n\n**Criteria:** Max 10 min lopen naar station\n\n**Gevonden: 15 woningen**\n\n🏠 **Top match:** Stationsplein 45\n€425.000 | 85m² | 2 min naar perron\nReistijd Amsterdam CS: 22 min\n\n**Pendeltijd analyse:**\n• Amsterdam: 22 min\n• Utrecht: 35 min\n• Den Haag: 48 min\n\n💡 *OV-score: 9.2/10*` },
    description: { schrijf: `**Woningbeschrijving appartement** ✍️\n\n*AI genereert tekst...*\n\n---\n\n**Prachtig appartement op toplocatie!**\n\nBent u op zoek naar een licht en ruim appartement in een bruisende buurt? Dan is dit uw kans!\n\nDit moderne appartement van 85m² biedt:\n\n• Ruime woonkamer met veel lichtinval\n• Open keuken met hoogwaardige apparatuur\n• 2 slaapkamers, waarvan 1 en-suite\n• Luxe badkamer met inloopdouche\n• Eigen parkeerplaats in garage\n\n**De buurt:**\nOp loopafstand vindt u diverse restaurants, winkels en het stadspark. OV binnen 5 minuten.\n\n---\n\n📋 *Wilt u deze tekst aanpassen of vertalen?*`, funda: `**Funda-geoptimaliseerde tekst** 📱\n\n*AI optimaliseert voor zoekresultaten...*\n\n---\n\n**VRIJSTAAND | 145m² | TUIN 250m² | ENERGIELABEL A**\n\nSchitterende vrijstaande woning in gewilde woonwijk!\n\n✨ **Highlights:**\n• Volledig gerenoveerd in 2023\n• Moderne aanbouw met lichtkoepel\n• Zonnepanelen (12 stuks)\n• Laadpaal voor elektrische auto\n\n🏠 **Indeling:**\nBegane grond: hal, toilet, woonkamer 45m², keuken, bijkeuken\nVerdieping: 4 slaapkamers, badkamer, apart toilet\nZolder: bergzolder met Velux\n\n📍 **Locatie:** Kindvriendelijke buurt, scholen binnen 500m\n\n---\n\n*SEO-score: 92/100*`, buurt: `**Buurtbeschrijving** 🏘️\n\n*AI analyseert omgevingsdata...*\n\n---\n\n**Woonwijk Oost - Levendig en groen**\n\nDeze populaire wijk combineert het beste van twee werelden: de rust van een groene omgeving met de levendigheid van de stad.\n\n**Voorzieningen (loopafstand):**\n🛒 Supermarkt: 3 min\n🏫 Basisschool: 5 min\n🏥 Huisarts: 7 min\n🚉 Station: 12 min\n🌳 Park: 2 min\n\n**Scores:**\n• Veiligheid: 8.4/10\n• Groen: 8.1/10\n• Voorzieningen: 8.7/10\n• OV-bereikbaarheid: 7.9/10\n\n**Bewoners zeggen:**\n"Heerlijk wonen met kinderen"\n"Goede mix van jong en oud"\n\n---`, vertaal: `**Translation to English** 🌍\n\n*AI translating...*\n\n---\n\n**Beautiful apartment in prime location!**\n\nAre you looking for a bright and spacious apartment in a vibrant neighborhood? This is your chance!\n\nThis modern 85m² apartment offers:\n\n• Spacious living room with abundant natural light\n• Open kitchen with high-end appliances\n• 2 bedrooms, including 1 en-suite\n• Luxury bathroom with walk-in shower\n• Private parking space in garage\n\n**The neighborhood:**\nVarious restaurants, shops, and the city park are within walking distance. Public transport within 5 minutes.\n\n---\n\n✅ *Translation complete. Need any adjustments?*` },
    viewing: { plan: `**Bezichtiging plannen** 📅\n\n**Beschikbare tijdslots:**\n\n📆 **Woensdag 29 jan**\n• 14:00 - 14:30 ✅\n• 15:00 - 15:30 ✅\n• 16:00 - 16:30 ❌ Bezet\n\n📆 **Donderdag 30 jan**\n• 10:00 - 10:30 ✅\n• 11:00 - 11:30 ✅\n• 14:00 - 14:30 ✅\n\n📆 **Zaterdag 1 feb**\n• 10:00 - 10:30 ✅\n• 11:00 - 11:30 ✅\n\n💬 *Welk moment heeft uw voorkeur?*`, beschikbaar: `**Beschikbare tijdslots deze week** 📅\n\n**Maandag t/m vrijdag:**\n• 10:00 - 12:00\n• 14:00 - 17:00\n\n**Zaterdag:**\n• 10:00 - 14:00\n\n**Zondag:**\n• Op aanvraag\n\n⏱️ **Duur bezichtiging:** 30 minuten\n\n📍 **Locatie:** Voorbeeldstraat 123\n\n🚗 **Parkeren:** Gratis voor de deur\n\n*Kies een moment en ik bevestig direct!*`, bevestig: `**Bevestigingsmail bezichtiging** ✉️\n\n*AI genereert e-mail...*\n\n---\n\n**Onderwerp:** Bevestiging bezichtiging Voorbeeldstraat 123\n\nGeachte heer/mevrouw,\n\nHierbij bevestigen wij uw bezichtiging:\n\n📅 Datum: Woensdag 29 januari 2025\n🕐 Tijd: 14:00 uur\n📍 Adres: Voorbeeldstraat 123\n👤 Contact: Makelaar van Dijk\n\n**Ter voorbereiding:**\n• Breng geldig legitimatiebewijs mee\n• Parkeren is gratis mogelijk voor de deur\n• Bij verhindering graag 24 uur van tevoren afmelden\n\nWij zien u graag!\n\nMet vriendelijke groet,\nAI Property\n\n---\n\n📤 *Wilt u deze mail versturen?*`, annuleer: `**Afspraak annuleren** ❌\n\nIk zie dat u een bezichtiging gepland heeft:\n\n📅 Woensdag 29 januari 2025\n🕐 14:00 uur\n📍 Voorbeeldstraat 123\n\n**Wilt u:**\n1️⃣ Annuleren\n2️⃣ Verplaatsen naar ander moment\n3️⃣ Toch behouden\n\n⚠️ *Annuleren binnen 24 uur kan de wachttijd voor een nieuwe afspraak verlengen.*\n\n💬 *Wat wilt u doen?*` },
    bidding: { goed: `**Advies: Wat is een goed bod?** 💰\n\n**Woning:** Voorbeeldstraat 123\n**Vraagprijs:** €450.000\n\n📊 **AI Analyse:**\n\n**Marktpositie:**\n• Vergelijkbare verkopen: €445.000 - €475.000\n• Gem. overbod buurt: 5,8%\n• Interesse: Hoog (12 bezichtigingen)\n\n**Aanbevolen bod:**\n🎯 **€465.000 - €480.000**\n\n**Strategie opties:**\n\n1️⃣ **Veilig:** €475.000 (5,5% boven vraag)\n   Kans: ~65%\n\n2️⃣ **Competitief:** €485.000 (7,8% boven vraag)\n   Kans: ~80%\n\n3️⃣ **Agressief:** €495.000 (10% boven vraag)\n   Kans: ~92%\n\n💡 *Overweeg ook: voorbehoud financiering weglaten verhoogt kans*`, analyseer: `**Biedingen analyse** 📊\n\n**Woning:** Voorbeeldstraat 123\n**Vraagprijs:** €450.000\n**Deadline:** Vrijdag 17:00\n\n**Ontvangen biedingen:**\n\n| # | Bedrag | Voorwaarden | Score |\n|---|--------|-------------|-------|\n| 1 | €485.000 | Geen | ⭐⭐⭐⭐⭐ |\n| 2 | €490.000 | Financiering | ⭐⭐⭐⭐ |\n| 3 | €475.000 | Geen | ⭐⭐⭐⭐ |\n| 4 | €480.000 | Bouwk. keuring | ⭐⭐⭐ |\n\n**Aanbeveling:**\nBod #1 (€485.000) biedt de beste combinatie van prijs en zekerheid.\n\n💬 *Wilt u een tegenbod voorstellen?*`, overbieden: `**Advies overbieden** 📈\n\n**Huidige markt (Q4 2024):**\n• 71% woningen boven vraagprijs verkocht\n• Gemiddeld overbod: 4-6%\n• In populaire wijken: 8-12%\n\n**Tips voor succesvol bieden:**\n\n✅ **Doe:**\n• Stel realistisch budget vast met hypotheekadviseur\n• Overweeg voorbehouden te laten vallen\n• Schrijf persoonlijke brief aan verkoper\n• Reageer snel na bezichtiging\n\n❌ **Vermijd:**\n• Bieden zonder maximumbudget\n• Emotioneel overbieden\n• Te veel voorwaarden\n\n⚠️ *Let op: bieden boven taxatiewaarde kan financieringsproblemen geven*`, voorwaarden: `**Voorwaarden bij bod** 📋\n\n**Standaard voorbehouden:**\n\n1️⃣ **Financieringsvoorbehoud**\n   Termijn: 4-6 weken\n   Impact: Minder aantrekkelijk voor verkoper\n\n2️⃣ **Bouwkundige keuring**\n   Termijn: 1-2 weken\n   Kosten: €300-500\n\n3️⃣ **NHG-voorbehoud**\n   Voor woningen tot €435.000\n\n4️⃣ **Verkoop eigen woning**\n   Sterk afhankelijk van situatie\n\n**In huidige markt:**\n⚠️ Biedingen zonder voorbehoud hebben 40% meer kans\n\n💡 *Tip: Bespreek met hypotheekadviseur wat haalbaar is*` },
    documents: { genereer: `**Koopakte genereren** 📄\n\n*AI stelt concept op...*\n\n---\n\n**KOOPOVEREENKOMST**\n\n**Verkoper:**\n[Naam verkoper]\n[Adres verkoper]\n\n**Koper:**\n[Naam koper]\n[Adres koper]\n\n**Object:**\nHet woonhuis met ondergrond, erf en tuin, plaatselijk bekend als [Adres], kadastraal bekend gemeente [Gemeente], sectie [X], nummer [Y].\n\n**Koopprijs:** € [bedrag]\n\n**Leveringsdatum:** [datum]\n\n**Ontbindende voorwaarden:**\n☐ Financieringsvoorbehoud tot [datum]\n☐ Bouwkundige keuring tot [datum]\n\n---\n\n⚠️ *Dit is een concept. Definitieve akte via notaris.*\n\n📤 *Wilt u dit doorsturen naar de notaris?*`, checklist: `**Checklist overdracht** ✅\n\n**Voor de overdracht:**\n☐ Hypotheek rond\n☐ Notaris gekozen\n☐ Taxatie ontvangen\n☐ Verzekeringen geregeld\n☐ Meterstanden noteren\n☐ Verhuizing gepland\n\n**Bij de notaris:**\n☐ Legitimatie meebrengen\n☐ Bankpas voor betaling\n☐ Controleer leveringsakte\n☐ Ontvang sleutels\n\n**Na de overdracht:**\n☐ Kadaster check (2-4 weken)\n☐ Gemeente: adreswijziging\n☐ Belastingdienst: WOZ\n☐ Nutsbedrijven overzetten\n☐ Internet/TV regelen\n\n📅 *Wilt u herinneringen instellen?*`, notaris: `**Wat heb ik nodig voor de notaris?** 📋\n\n**Verplichte documenten:**\n\n1️⃣ **Legitimatie**\n   Paspoort of ID-kaart (geldig)\n\n2️⃣ **Koopovereenkomst**\n   Getekend door beide partijen\n\n3️⃣ **Financieringsbewijs**\n   Hypotheekofferte of eigen middelen\n\n4️⃣ **Taxatierapport**\n   Voor hypotheekverstrekker\n\n**Bij de afspraak:**\n• Duur: ca. 1 uur\n• Kosten: €1.000 - €1.500 (koper)\n• Betaling: via notaris (koopsom + kosten)\n\n**Tip:**\nVraag conceptakte minimaal 3 dagen voor ondertekening op!\n\n💬 *Heeft u al een notaris gekozen?*`, eigendom: `**Uitleg eigendomsakte** 📜\n\n**Wat is een eigendomsakte?**\n\nDe eigendomsakte (leveringsakte) is het officiële bewijs dat u eigenaar bent van de woning. Deze wordt opgesteld door de notaris.\n\n**Inhoud:**\n• Persoonsgegevens koper en verkoper\n• Kadastrale gegevens woning\n• Koopsom en betalingswijze\n• Leveringsdatum\n• Eventuele erfdienstbaarheden\n• Hypotheekgegevens\n\n**Na ondertekening:**\n• Notaris schrijft in bij Kadaster\n• U ontvangt kopie binnen 2 weken\n• Origineel blijft bij notaris\n\n💡 *Bewaar uw eigendomsakte altijd goed!*` }
  },
  en: {
    valuation: { worth: `**Property Valuation** 🏠\n\n*AI analyzing market data...*\n\n📊 **Estimated value:** €425,000 - €465,000\n\n**Analysis:**\n• Comparable sales: €445,000 avg.\n• Regional price increase: +11.5% YoY\n• Property type adjustment: +2%\n• Condition: Good\n\n**Market indicators:**\n• Scarcity index: 2.1 (very tight)\n• Avg. selling time: 27 days\n• 71% sold above asking price\n\n💡 *Advice: In current market, expect upper range.*`, compare: `**Area Price Comparison** 📊\n\n**Recent sales (3 months):**\n\n🏠 Example Street 12\n€458,000 | 95m² | €4,821/m²\n\n🏠 Example Street 28\n€442,000 | 88m² | €5,023/m²\n\n🏠 Parallel Road 5\n€475,000 | 102m² | €4,657/m²\n\n**Area average:**\n• Price per m²: €4,834\n• Selling time: 24 days\n• Overbid: average 5.2%`, increase: `**Value Development Forecast** 📈\n\n**Expected value over:**\n• 6 months: +3-4%\n• 12 months: +5-7%\n• 24 months: +8-12%\n\n**Factors:**\n✅ Continued scarcity\n✅ Declining mortgage rates\n✅ Rising wages\n⚠️ Uncertain: new construction\n\n*Based on NVM and Rabobank forecasts*`, renovation: `**Renovation Impact on Value** 🔧\n\n**Estimated value increase:**\n\n| Renovation | Cost | Value Increase |\n|------------|------|----------------|\n| New kitchen | €15,000 | +€20,000-25,000 |\n| Bathroom | €10,000 | +€12,000-18,000 |\n| Roof insulation | €8,000 | +€10,000-15,000 |\n| Solar panels | €6,000 | +€8,000-12,000 |\n| Energy label A | €25,000 | +€35,000-45,000 |\n\n💡 *Best ROI: Energy label improvement and kitchen*` },
    search: { search: `**Search Results up to €400,000** 🔍\n\n*AI searching 28,000 properties...*\n\n**12 matches found:**\n\n🏠 **City Center Apartment**\n€385,000 | 72m² | 2 bed | Energy label B\n⭐ 94% match with your profile\n\n🏠 **Corner House East**\n€399,000 | 95m² | 3 bed | Garden 45m²\n⭐ 89% match\n\n🏠 **Upper Floor South**\n€375,000 | 68m² | 2 bed | Roof terrace\n⭐ 85% match\n\n📱 *Want alerts for new properties?*`, amsterdam: `**Apartments Amsterdam** 🏙️\n\n**Market overview:**\n• Average price: €525,000\n• Price per m²: €7,200\n• Available: 1,850 properties\n\n**Top 3 neighborhoods for budget:**\n\n1️⃣ **Noord** - Up and coming\n   Avg. €4,800/m² | Score: 8.2\n\n2️⃣ **Nieuw-West** - Many amenities\n   Avg. €5,100/m² | Score: 7.9\n\n3️⃣ **Zuidoost** - Spacious apartments\n   Avg. €4,500/m² | Score: 7.6`, garden: `**Homes with Garden & 3 Bedrooms** 🏡\n\n*Filtering your criteria...*\n\n**8 properties found:**\n\n✅ All with minimum 3 bedrooms\n✅ All with garden (avg. 65m²)\n✅ Price range: €385,000 - €525,000\n\n**Recommendation #1:**\nTerraced house Buitenveldert\n€465,000 | 112m² | Garden 80m²\nWalking distance to school\n\n📅 *Want to schedule a viewing?*`, station: `**Properties Near Station** 🚉\n\n**Criteria:** Max 10 min walk\n\n**Found: 15 properties**\n\n🏠 **Top match:** Station Square 45\n€425,000 | 85m² | 2 min to platform\nTravel time Amsterdam CS: 22 min\n\n**Commute analysis:**\n• Amsterdam: 22 min\n• Utrecht: 35 min\n• The Hague: 48 min\n\n💡 *Transit score: 9.2/10*` },
    description: { write: `**Property Description** ✍️\n\n*AI generating text...*\n\n---\n\n**Beautiful apartment in prime location!**\n\nLooking for a bright and spacious apartment in a vibrant neighborhood? This is your chance!\n\nThis modern 85m² apartment offers:\n\n• Spacious living room with natural light\n• Open kitchen with high-end appliances\n• 2 bedrooms, 1 en-suite\n• Luxury bathroom with walk-in shower\n• Private parking in garage\n\n**The neighborhood:**\nRestaurants, shops, and city park within walking distance.\n\n---\n\n📋 *Want to edit or translate?*`, funda: `**Funda-Optimized Text** 📱\n\n*AI optimizing for search...*\n\n---\n\n**DETACHED | 145m² | GARDEN 250m² | ENERGY LABEL A**\n\nStunning detached home in sought-after area!\n\n✨ **Highlights:**\n• Fully renovated 2023\n• Modern extension with skylight\n• Solar panels (12 units)\n• EV charging point\n\n🏠 **Layout:**\nGround: hall, WC, living 45m², kitchen\nFirst: 4 bedrooms, bathroom\nAttic: storage with Velux\n\n📍 **Location:** Family-friendly, schools within 500m\n\n---\n\n*SEO score: 92/100*`, neighborhood: `**Neighborhood Description** 🏘️\n\n*AI analyzing area data...*\n\n---\n\n**East District - Lively and Green**\n\nThis popular area combines the best of both worlds.\n\n**Amenities (walking):**\n🛒 Supermarket: 3 min\n🏫 Primary school: 5 min\n🏥 Doctor: 7 min\n🚉 Station: 12 min\n🌳 Park: 2 min\n\n**Scores:**\n• Safety: 8.4/10\n• Green: 8.1/10\n• Amenities: 8.7/10\n• Transit: 7.9/10\n\n---`, translate: `**Vertaling naar Nederlands** 🌍\n\n*AI vertaalt...*\n\n---\n\n**Prachtig appartement op toplocatie!**\n\nBent u op zoek naar een licht en ruim appartement? Dit is uw kans!\n\nDit moderne appartement van 85m² biedt:\n\n• Ruime woonkamer met veel lichtinval\n• Open keuken met apparatuur\n• 2 slaapkamers\n• Luxe badkamer\n• Eigen parkeerplaats\n\n**De buurt:**\nRestaurants, winkels en park op loopafstand.\n\n---\n\n✅ *Vertaling compleet!*` },
    viewing: { schedule: `**Schedule Viewing** 📅\n\n**Available slots:**\n\n📆 **Wednesday Jan 29**\n• 14:00 - 14:30 ✅\n• 15:00 - 15:30 ✅\n• 16:00 - 16:30 ❌ Booked\n\n📆 **Thursday Jan 30**\n• 10:00 - 10:30 ✅\n• 11:00 - 11:30 ✅\n\n📆 **Saturday Feb 1**\n• 10:00 - 10:30 ✅\n• 11:00 - 11:30 ✅\n\n💬 *Which time works for you?*`, available: `**Available Time Slots** 📅\n\n**Monday to Friday:**\n• 10:00 - 12:00\n• 14:00 - 17:00\n\n**Saturday:**\n• 10:00 - 14:00\n\n**Sunday:**\n• By request\n\n⏱️ **Duration:** 30 minutes\n📍 **Location:** Example Street 123\n🚗 **Parking:** Free at door\n\n*Choose a time and I'll confirm!*`, confirm: `**Viewing Confirmation Email** ✉️\n\n*AI generating email...*\n\n---\n\n**Subject:** Viewing Confirmation Example St 123\n\nDear Sir/Madam,\n\nPlease find your viewing confirmation:\n\n📅 Date: Wednesday January 29, 2025\n🕐 Time: 14:00\n📍 Address: Example Street 123\n👤 Contact: Agent van Dijk\n\n**Preparation:**\n• Bring valid ID\n• Free parking available\n• Cancel 24 hours in advance if needed\n\nWe look forward to seeing you!\n\nBest regards,\nAI Property\n\n---\n\n📤 *Send this email?*`, cancel: `**Cancel Appointment** ❌\n\nYour scheduled viewing:\n\n📅 Wednesday January 29, 2025\n🕐 14:00\n📍 Example Street 123\n\n**Would you like to:**\n1️⃣ Cancel\n2️⃣ Reschedule\n3️⃣ Keep appointment\n\n⚠️ *Canceling within 24 hours may delay rebooking.*\n\n💬 *What would you like to do?*` },
    bidding: { good: `**Advice: What is a Good Bid?** 💰\n\n**Property:** Example Street 123\n**Asking:** €450,000\n\n📊 **AI Analysis:**\n\n**Market position:**\n• Comparable sales: €445,000 - €475,000\n• Avg. overbid area: 5.8%\n• Interest: High (12 viewings)\n\n**Recommended bid:**\n🎯 **€465,000 - €480,000**\n\n**Strategy options:**\n\n1️⃣ **Safe:** €475,000 (+5.5%)\n   Chance: ~65%\n\n2️⃣ **Competitive:** €485,000 (+7.8%)\n   Chance: ~80%\n\n3️⃣ **Aggressive:** €495,000 (+10%)\n   Chance: ~92%`, analyze: `**Bids Analysis** 📊\n\n**Property:** Example Street 123\n**Asking:** €450,000\n**Deadline:** Friday 17:00\n\n**Received bids:**\n\n| # | Amount | Conditions | Score |\n|---|--------|------------|-------|\n| 1 | €485,000 | None | ⭐⭐⭐⭐⭐ |\n| 2 | €490,000 | Financing | ⭐⭐⭐⭐ |\n| 3 | €475,000 | None | ⭐⭐⭐⭐ |\n| 4 | €480,000 | Inspection | ⭐⭐⭐ |\n\n**Recommendation:**\nBid #1 offers best combination of price and certainty.`, overbid: `**Overbidding Advice** 📈\n\n**Current market (Q4 2024):**\n• 71% sold above asking\n• Average overbid: 4-6%\n• Popular areas: 8-12%\n\n**Tips for success:**\n\n✅ **Do:**\n• Set realistic budget with advisor\n• Consider dropping conditions\n• Write personal letter to seller\n• Respond quickly after viewing\n\n❌ **Avoid:**\n• Bidding without max budget\n• Emotional overbidding\n• Too many conditions\n\n⚠️ *Bidding above appraisal may cause financing issues*`, conditions: `**Bid Conditions** 📋\n\n**Standard conditions:**\n\n1️⃣ **Financing clause**\n   Period: 4-6 weeks\n   Impact: Less attractive to seller\n\n2️⃣ **Building inspection**\n   Period: 1-2 weeks\n   Cost: €300-500\n\n3️⃣ **NHG clause**\n   For properties up to €435,000\n\n4️⃣ **Sale of own property**\n   Depends on situation\n\n**In current market:**\n⚠️ Bids without conditions have 40% higher chance\n\n💡 *Tip: Discuss with mortgage advisor*` },
    documents: { generate: `**Generate Purchase Deed** 📄\n\n*AI drafting concept...*\n\n---\n\n**PURCHASE AGREEMENT**\n\n**Seller:**\n[Seller name]\n[Seller address]\n\n**Buyer:**\n[Buyer name]\n[Buyer address]\n\n**Property:**\nThe residential property at [Address], cadastral [details].\n\n**Purchase price:** € [amount]\n\n**Transfer date:** [date]\n\n**Resolutive conditions:**\n☐ Financing clause until [date]\n☐ Building inspection until [date]\n\n---\n\n⚠️ *This is a concept. Final deed via notary.*\n\n📤 *Forward to notary?*`, checklist: `**Transfer Checklist** ✅\n\n**Before transfer:**\n☐ Mortgage arranged\n☐ Notary selected\n☐ Appraisal received\n☐ Insurance arranged\n☐ Note meter readings\n☐ Moving planned\n\n**At notary:**\n☐ Bring ID\n☐ Bank card for payment\n☐ Check deed of transfer\n☐ Receive keys\n\n**After transfer:**\n☐ Kadaster check (2-4 weeks)\n☐ Municipality: address change\n☐ Tax office: WOZ\n☐ Transfer utilities\n☐ Arrange internet/TV\n\n📅 *Set reminders?*`, notary: `**What Do I Need for the Notary?** 📋\n\n**Required documents:**\n\n1️⃣ **Identification**\n   Valid passport or ID\n\n2️⃣ **Purchase agreement**\n   Signed by both parties\n\n3️⃣ **Financing proof**\n   Mortgage offer or own funds\n\n4️⃣ **Appraisal report**\n   For mortgage lender\n\n**At appointment:**\n• Duration: approx. 1 hour\n• Costs: €1,000 - €1,500 (buyer)\n• Payment: via notary\n\n**Tip:**\nRequest draft deed 3 days before signing!\n\n💬 *Have you chosen a notary?*`, deed: `**Property Deed Explanation** 📜\n\n**What is a property deed?**\n\nThe deed of transfer is official proof of ownership, prepared by the notary.\n\n**Contents:**\n• Personal details buyer/seller\n• Cadastral property details\n• Purchase price and payment\n• Transfer date\n• Any easements\n• Mortgage details\n\n**After signing:**\n• Notary registers at Kadaster\n• You receive copy within 2 weeks\n• Original stays with notary\n\n💡 *Always keep your deed safe!*` }
  }
};

const getResp = (lang, mod, q) => {
  const mr = R[lang][mod]; if (!mr) return `**${modules[mod]?.name[lang]}**\n\nVoor specifieke vragen, neem contact op.`;
  const ql = q.toLowerCase();
  for (const [k, v] of Object.entries(mr)) if (ql.includes(k.substring(0, 4))) return v;
  return Object.values(mr)[0];
};

export default function App() {
  const [lang, setLang] = useState('nl');
  const [mod, setMod] = useState(null);
  const [msgs, setMsgs] = useState([]);
  const [inp, setInp] = useState('');
  const [typing, setTyping] = useState(false);
  const [hist, setHist] = useState([]);
  const [listening, setListening] = useState(false);
  const endRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  // Speech Recognition Setup
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = lang === 'nl' ? 'nl-NL' : 'en-US';
      
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInp(transcript);
        setListening(false);
      };
      
      recognitionRef.current.onerror = () => setListening(false);
      recognitionRef.current.onend = () => setListening(false);
    }
  }, [lang]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert(T[lang].speechNotSupported);
      return;
    }
    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      recognitionRef.current.lang = lang === 'nl' ? 'nl-NL' : 'en-US';
      recognitionRef.current.start();
      setListening(true);
    }
  };

  const selMod = (id) => { 
    setMod(id); 
    const m = modules[id]; 
    const welcomeMsg = lang === 'nl' 
      ? `Welkom bij **${m.name[lang]}**! 🏠\n\nKies een voorbeeld of stel uw vraag (typ of spreek).\n\n🎤 *Klik op de microfoon om te spreken*\n✨ *AI genereert gepersonaliseerde antwoorden*`
      : `Welcome to **${m.name[lang]}**! 🏠\n\nChoose an example or ask your question (type or speak).\n\n🎤 *Click the microphone to speak*\n✨ *AI generates personalized answers*`;
    setMsgs([{ t: 'ai', txt: welcomeMsg }]); 
    if (!hist.includes(m.name[lang])) setHist([...hist, m.name[lang]]); 
  };

  const send = (txt) => { 
    if (!txt.trim()) return; 
    setMsgs(m => [...m, { t: 'u', txt }]); 
    setInp(''); 
    setTyping(true); 
    // Simulate AI generation with variable timing
    const delay = 800 + Math.random() * 1200;
    setTimeout(() => { 
      setMsgs(m => [...m, { t: 'ai', txt: getResp(lang, mod, txt) }]); 
      setTyping(false); 
    }, delay); 
  };

  const report = () => { 
    const r = `AI PROPERTY REPORT\n${'='.repeat(40)}\n${new Date().toLocaleString()}\n\nModules: ${hist.join(', ')}\n\n${msgs.map(m => `[${m.t === 'u' ? 'USER' : 'AI'}]\n${m.txt.replace(/\*\*/g, '')}`).join('\n\n')}\n\nPowered by Nxt Era Solutions`; 
    const b = new Blob([r], { type: 'text/plain' }); 
    const a = document.createElement('a'); 
    a.href = URL.createObjectURL(b); 
    a.download = `AIProperty-${new Date().toISOString().split('T')[0]}.txt`; 
    a.click(); 
  };

  const render = (txt) => txt.split('\n').map((l, i) => { 
    let h = l.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>'); 
    const s = l.startsWith('•') || l.startsWith('☐') || l.startsWith('✅') || l.startsWith('❌') || l.startsWith('⚠️') || /^\d+️⃣/.test(l) || /^\d+\./.test(l) || /^\|/.test(l) ? { marginLeft: 16, marginBottom: 4 } : { marginBottom: l ? 6 : 2 }; 
    return <div key={i} style={s} dangerouslySetInnerHTML={{ __html: h || '&nbsp;' }} />; 
  });

  const switchL = (nl) => { 
    setLang(nl); 
    if (mod) { 
      const m = modules[mod];
      const welcomeMsg = nl === 'nl' 
        ? `Welkom bij **${m.name[nl]}**! 🏠\n\n🎤 Spraakherkenning actief\n✨ AI generatie ingeschakeld`
        : `Welcome to **${m.name[nl]}**! 🏠\n\n🎤 Speech recognition active\n✨ AI generation enabled`;
      setMsgs([{ t: 'ai', txt: welcomeMsg }]); 
      setHist([m.name[nl]]); 
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #1E3A5F, #2C3E50, #27AE60)', fontFamily: 'Inter, sans-serif' }}>
      <header style={{ background: 'rgba(255,255,255,0.1)', padding: '12px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: '1.8rem' }}>🏠</span>
            <div>
              <h1 style={{ margin: 0, color: 'white', fontSize: '1.3rem' }}>{T[lang].title}</h1>
              <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.7rem' }}>{T[lang].subtitle}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button onClick={() => switchL('nl')} style={{ padding: '5px 10px', background: lang === 'nl' ? 'white' : 'rgba(255,255,255,0.2)', color: lang === 'nl' ? '#1E3A5F' : 'white', border: 'none', borderRadius: 5, cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem' }}>🇳🇱</button>
            <button onClick={() => switchL('en')} style={{ padding: '5px 10px', background: lang === 'en' ? 'white' : 'rgba(255,255,255,0.2)', color: lang === 'en' ? '#1E3A5F' : 'white', border: 'none', borderRadius: 5, cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem' }}>🇬🇧</button>
            {mod && <button onClick={() => { setMod(null); setMsgs([]); setHist([]); }} style={{ marginLeft: 10, padding: '6px 14px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: 6, color: 'white', cursor: 'pointer' }}>{T[lang].back}</button>}
          </div>
        </div>
      </header>

      <main style={{ padding: 20, maxWidth: 1400, margin: '0 auto' }}>
        {!mod ? (
          <div style={{ maxWidth: 1000, margin: '0 auto' }}>
            <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: 28, textAlign: 'center', marginBottom: 28, color: 'white' }}>
              <h2 style={{ margin: '0 0 10px', fontSize: '1.6rem' }}>{T[lang].welcome}</h2>
              <p style={{ margin: '0 0 15px', opacity: 0.9 }}>{T[lang].welcomeText}</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 20, fontSize: '0.85rem', opacity: 0.8 }}>
                <span>🎤 {lang === 'nl' ? 'Spraakherkenning' : 'Speech Recognition'}</span>
                <span>✨ {lang === 'nl' ? 'AI Generatie' : 'AI Generation'}</span>
                <span>🌍 {lang === 'nl' ? 'Tweetalig' : 'Bilingual'}</span>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
              {Object.entries(modules).map(([id, m]) => (
                <button key={id} onClick={() => selMod(id)} style={{ background: 'white', border: 'none', borderRadius: 14, padding: 20, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transition: 'transform 0.2s' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-3px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  <span style={{ fontSize: '2.2rem' }}>{m.icon}</span>
                  <span style={{ fontWeight: 700, color: '#1E3A5F' }}>{m.name[lang]}</span>
                  <span style={{ fontSize: '0.8rem', color: '#666' }}>{m.desc[lang]}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 20, height: 'calc(100vh - 140px)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 14 }}>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', marginBottom: 8 }}>{T[lang].module}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'white' }}>
                  <span style={{ fontSize: '1.4rem' }}>{modules[mod].icon}</span>
                  <span style={{ fontWeight: 600 }}>{modules[mod].name[lang]}</span>
                </div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 14, flex: 1, overflow: 'auto' }}>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', marginBottom: 8 }}>{T[lang].examples}</div>
                {modules[mod].ex[lang].map((q, i) => (
                  <button key={i} onClick={() => send(q)} style={{ display: 'block', width: '100%', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 6, padding: 10, color: 'white', cursor: 'pointer', textAlign: 'left', fontSize: '0.85rem', marginBottom: 6 }}>{q}</button>
                ))}
              </div>
              <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 14 }}>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', marginBottom: 8 }}>{T[lang].history}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                  {hist.map((h, i) => <span key={i} style={{ background: 'rgba(39,174,96,0.4)', color: 'white', padding: '3px 8px', borderRadius: 12, fontSize: '0.75rem' }}>{h}</span>)}
                </div>
              </div>
              <button onClick={report} style={{ background: 'linear-gradient(135deg, #27AE60, #2ECC71)', border: 'none', borderRadius: 8, padding: 12, color: 'white', cursor: 'pointer', fontWeight: 600 }}>{T[lang].download}</button>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.95)', borderRadius: 14, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div style={{ flex: 1, overflowY: 'auto', padding: 18 }}>
                {msgs.map((m, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 12, flexDirection: m.t === 'u' ? 'row-reverse' : 'row' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: m.t === 'u' ? '#27AE60' : '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 }}>{m.t === 'u' ? '👤' : '🏠'}</div>
                    <div style={{ maxWidth: '72%', padding: 12, borderRadius: 12, fontSize: '0.88rem', lineHeight: 1.5, ...(m.t === 'u' ? { background: 'linear-gradient(135deg, #27AE60, #2ECC71)', color: 'white' } : { background: '#f5f5f5', color: '#333' }) }}>{render(m.txt)}</div>
                  </div>
                ))}
                {typing && (
                  <div style={{ display: 'flex', gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🏠</div>
                    <div style={{ background: '#f5f5f5', padding: 12, borderRadius: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: '0.85rem', color: '#666' }}>{T[lang].aiGen}</span>
                        <div style={{ display: 'flex', gap: 4 }}>
                          {[0,1,2].map(i => <span key={i} style={{ width: 6, height: 6, background: '#27AE60', borderRadius: '50%', animation: 'b 1.4s infinite', animationDelay: `${i*0.2}s` }} />)}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={endRef} />
              </div>

              <form onSubmit={e => { e.preventDefault(); send(inp); }} style={{ display: 'flex', gap: 10, padding: 14, borderTop: '1px solid #e0e0e0', alignItems: 'center' }}>
                <button type="button" onClick={toggleListening} title={T[lang].micTitle} style={{ width: 44, height: 44, borderRadius: '50%', border: 'none', background: listening ? '#E74C3C' : 'linear-gradient(135deg, #1E3A5F, #2C3E50)', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', transition: 'all 0.3s', animation: listening ? 'pulse 1s infinite' : 'none' }}>
                  🎤
                </button>
                <input 
                  value={inp} 
                  onChange={e => setInp(e.target.value)} 
                  placeholder={listening ? T[lang].listening : T[lang].placeholder} 
                  style={{ flex: 1, padding: '10px 14px', border: '2px solid #e0e0e0', borderRadius: 8, fontSize: '0.9rem', outline: 'none', background: listening ? '#fff3f3' : 'white' }} 
                />
                <button type="submit" style={{ padding: '10px 20px', background: 'linear-gradient(135deg, #1E3A5F, #27AE60)', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 }}>{T[lang].send}</button>
              </form>
            </div>
          </div>
        )}
      </main>

      <footer style={{ background: 'rgba(0,0,0,0.2)', padding: 10, textAlign: 'center', color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>{T[lang].footer}</footer>
      
      <style>{`
        @keyframes b{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-3px)}}
        @keyframes pulse{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(231,76,60,0.7)}50%{transform:scale(1.05);box-shadow:0 0 0 10px rgba(231,76,60,0)}}
        *{box-sizing:border-box;margin:0}
        @media(max-width:900px){main>div{grid-template-columns:1fr!important}}
      `}</style>
    </div>
  );
}
