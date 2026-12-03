/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, X, Users, MapPin, Trophy, Mail, Crown } from 'lucide-react';
import { Language, t } from '../../i18n';

export interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

interface HowItWorksLocaleContent {
  title: string;
  subtitle: string;
  introBadge: string;
  introTitle: string;
  introDesc: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  footer: string;
}

const CONTENT: Record<Language, HowItWorksLocaleContent> = {
  sv: {
    title: 'Hur funkar det?',
    subtitle: 'Så här fungerar roller och deltagande i tipspromenaden',
    introBadge: 'Allmänt',
    introTitle: 'Quiz-masterns roll',
    introDesc: 'Quiz-mastern förbereder rundan under Redigera eller Bibliotek (frågor, eventuella GPS-stationer, ordning och lösenord) och delar sedan en länk till deltagarna. Ni kan gå tillsammans på en gemensam mobil eller spela på var sin mobil – då skickar deltagarna sina svar till Quiz-mastern, som sammanställer resultatet och låser upp facit.',
    step1Title: 'Ange namn & lägg till deltagare',
    step1Desc: 'Öppna ett delat quiz eller välj ett färdigt i appen. Byt namnet "Jag" till ditt riktiga namn under Deltagare, eller lägg till fler personer/lag om ni går på samma enhet. Välj Barn 👶 eller Vuxen 🧑 så får alla rätt anpassade frågor.',
    step2Title: 'Gå tipspromenaden & svara',
    step2Desc: 'Tryck på Starta tipspromenaden! Använd kartan, kompassen eller frågelistan för att hitta stationerna. Har en fråga GPS-plats låses den upp när du kommer nära, och om ordningsföljd krävs svarar du från fråga 1 och framåt. Svara på 1X2, poängfrågor, fritext eller poängtrappa.',
    step3Title: 'Skicka svar, se resultat & facit',
    step3Desc: 'Under Resultat ser du poängställning och gången GPS-rutt. Spelar ni på olika mobiler väljer du Mer → Skicka in våra svar för att dela svaren med Quiz-mastern. När alla har svarat (eller när Quiz-mastern anger lösenordet) låses facit och alla svar upp.',
    footer: 'Inställningar och skapande av nya quiz nås via menyvalet Redigera (kräver app-lösenord).'
  },
  en: {
    title: 'How It Works',
    subtitle: 'Roles and how to participate in the quiz walk',
    introBadge: 'General',
    introTitle: 'The Quiz-master’s Role',
    introDesc: 'The Quiz-master prepares the trail under Edit or Library (questions, optional GPS stations, question order, and password) and shares a direct link with the participants. You can walk together using one shared device or play on separate phones—participants can then send their answers back to the Quiz-master, who gathers the results and unlocks the answer key.',
    step1Title: 'Enter Name & Add Participants',
    step1Desc: 'Open a shared quiz link or pick one in the app. Rename "Me" to your real name under Participants, or add more players/teams if sharing one device. Choose Child 👶 or Adult 🧑 so everyone gets age-appropriate questions.',
    step2Title: 'Walk the Trail & Answer',
    step2Desc: 'Tap Start the Quiz! Use the map, compass, or question list to find each station. Geotagged questions unlock automatically when you get close, and if sequential order is enabled, answer from question 1 onwards (1X2, points, free-text, or clue ladder).',
    step3Title: 'Share Answers, View Results & Key',
    step3Desc: 'Under Results, view the leaderboard and your walked GPS trail. If playing on separate phones, open More → Submit our answers to send your answers to the Quiz-master. Once everyone finishes (or when the Quiz-master enters the quiz password), the answer key unlocks.',
    footer: 'Settings and quiz creation are available under Edit (requires app password).'
  },
  nl: {
    title: 'Hoe werkt het?',
    subtitle: 'Rollen en hoe je meedoet aan de quizwandeling',
    introBadge: 'Algemeen',
    introTitle: 'De rol van de Quiz-master',
    introDesc: 'De Quiz-master bereidt de route voor onder Bewerken of Bibliotheek (vragen, optionele GPS-posten, volgorde en wachtwoord) en deelt een directe link met de deelnemers. Jullie kunnen samen op één apparaat lopen of ieder op een eigen telefoon – deelnemers sturen dan hun antwoorden naar de Quiz-master, die de resultaten verzamelt en de antwoorden vrijgeeft.',
    step1Title: 'Naam invullen & deelnemers toevoegen',
    step1Desc: 'Open een gedeelde quizlink of kies een quiz in de app. Wijzig "Ik" onder Deelnemers naar je echte naam, of voeg extra spelers/teams toe op hetzelfde apparaat. Kies Kind 👶 of Volwassene 🧑 voor aangepaste vragen.',
    step2Title: 'De route lopen & vragen beantwoorden',
    step2Desc: 'Tik op Quiz starten! Gebruik de kaart, het kompas of de vragenlijst om de posten te vinden. Vragen met GPS worden ontgrendeld als je dichtbij komt, en bij vaste volgorde beantwoord je ze vanaf vraag 1 (1X2, punten, vrije tekst of aanwijzingenladder).',
    step3Title: 'Antwoorden sturen, resultaten & oplossingen',
    step3Desc: 'Onder Resultaten zie je de ranglijst en je gelopen GPS-route. Speel je op aparte telefoons, kies dan Meer → Onze antwoorden versturen naar de Quiz-master. Zodra iedereen klaar is (of met het quizwachtwoord) worden de antwoorden ontgrendeld.',
    footer: 'Instellingen en nieuwe quizzen maken zijn beschikbaar onder Bewerken (vereist app-wachtwoord).'
  },
  be: {
    title: 'Hoe werkt het?',
    subtitle: 'Rollen en hoe je deelneemt aan de quizwandeling',
    introBadge: 'Algemeen',
    introTitle: 'De rol van de Quiz-master',
    introDesc: 'De Quiz-master bereidt de wandeling voor onder Bewerken of Bibliotheek (vragen, optionele GPS-posten, volgorde en wachtwoord) en deelt een link met de deelnemers. Jullie kunnen samen op één toestel spelen of elk op een eigen smartphone – deelnemers sturen dan hun antwoorden terug naar de Quiz-master, die alles verzamelt en de oplossingen vrijschakelt.',
    step1Title: 'Naam invullen & deelnemers toevoegen',
    step1Desc: 'Open een gedeelde quizlink of kies er een in de app. Verander "Ik" onder Deelnemers naar je echte naam, of voeg extra spelers/teams toe op hetzelfde toestel. Kies Kind 👶 of Volwassene 🧑 voor aangepaste vragen.',
    step2Title: 'De tocht stappen & vragen beantwoorden',
    step2Desc: 'Tik op Quiz starten! Gebruik de kaart, het kompas of de vragenlijst om de posten te vinden. GPS-vragen gaan automatisch open wanneer je dichtbij bent, en bij vaste volgorde antwoord je vanaf vraag 1 (1X2, punten, vrije tekst of aanwijzingenladder).',
    step3Title: 'Antwoorden doorsturen, resultaten & oplossingen',
    step3Desc: 'Onder Resultaten bekijk je het klassement en je gewandelde GPS-route. Speelt iedereen op een eigen gsm, kies dan Meer → Onze antwoorden doorsturen naar de Quiz-master. Zodra iedereen klaar is (of met het quizwachtwoord) gaan de antwoorden open.',
    footer: 'Instellingen en nieuwe quizzen maken vind je onder Bewerken (vereist app-wachtwoord).'
  },
  no: {
    title: 'Hvordan fungerer det?',
    subtitle: 'Roller og hvordan du deltar i quizløypa',
    introBadge: 'Generelt',
    introTitle: 'Quiz-masterens rolle',
    introDesc: 'Quiz-masteren forbereder løypa under Rediger eller Bibliotek (spørsmål, eventuelle GPS-stasjoner, rekkefølge og passord) og deler en lenke med deltakerne. Dere kan gå sammen på én mobil eller spille på hver sin – da sender deltakerne svarene sine til Quiz-masteren, som samler resultatene og låser opp fasiten.',
    step1Title: 'Skriv navn & legg til deltakere',
    step1Desc: 'Åpne en delt quiz eller velg en i appen. Endre "Jeg" til ditt eget navn under Deltakere, eller legg til flere hvis dere deler enhet. Velg Barn 👶 eller Voksen 🧑 for tilpassede spørsmål.',
    step2Title: 'Gå runden & svar på spørsmål',
    step2Desc: 'Trykk Start quizen! Bruk kartet, kompasset eller listen for å finne postene. Geotaggede spørsmål låses opp når du nærmer deg, og hvis rekkefølge kreves svarer du fra spørsmål 1 og utover.',
    step3Title: 'Send svar, se resultater & fasit',
    step3Desc: 'Under Resultater ser du poengtavle og gått GPS-rute. Spiller dere på egne mobiler, velg Mer → Send inn svarene våre til Quiz-masteren. Når alle er ferdige (eller med quiz-passordet) låses fasiten opp.',
    footer: 'Innstillinger og oppretting av nye quizer finnes under Rediger (krever app-passord).'
  },
  da: {
    title: 'Hvordan virker det?',
    subtitle: 'Roller og hvordan du deltager i quizturen',
    introBadge: 'Generelt',
    introTitle: 'Quiz-masterens rolle',
    introDesc: 'Quiz-masteren forbereder turen under Rediger eller Bibliotek (spørgsmål, eventuelle GPS-poster, rækkefølge og adgangskode) og deler et link med deltagerne. I kan gå sammen på én telefon eller på hver jeres – så sender deltagerne deres svar til Quiz-masteren, som samler resultaterne og låser facit op.',
    step1Title: 'Indtast navn & tilføj deltagere',
    step1Desc: 'Åbn en delt quiz eller vælg en i appen. Ret "Jeg" til dit rigtige navn under Deltagere, eller tilføj flere personer/hold på samme enhed. Vælg Barn 👶 eller Voksen 🧑 for tilpassede spørgsmål.',
    step2Title: 'Gå turen & svar på spørgsmål',
    step2Desc: 'Tryk Start quizzen! Brug kortet, kompasset eller listen til at finde posterne. Geotaggede spørgsmål låses op, når du er tæt på, og ved fast rækkefølge svarer du fra spørgsmål 1 og frem.',
    step3Title: 'Send svar, se resultater & facit',
    step3Desc: 'Under Resultater ser du stillingen og din gåede GPS-rute. Spiller I på separate telefoner, brug Mere → Indsend vores svar til Quiz-masteren. Når alle har svaret (eller med quiz-koden), låses facit op.',
    footer: 'Indstillinger og oprettelse af nye quizzer findes under Rediger (kræver app-adgangskode).'
  },
  fi: {
    title: 'Näin se toimii',
    subtitle: 'Roolit ja osallistuminen tietovisapolulle',
    introBadge: 'Yleistä',
    introTitle: 'Quiz-masterin rooli',
    introDesc: 'Quiz-master valmistelee kierroksen Muokkaa- tai Kirjasto-osiossa (kysymykset, mahdolliset GPS-rastit, järjestyksen ja salasanan) ja jakaa linkin osallistujille. Voitte kiertää yhdessä yhdellä laitteella tai kukin omalla puhelimellaan – silloin osallistujat lähettävät vastauksensa Quiz-masterille, joka kokoaa tulokset ja avaa oikeat vastaukset.',
    step1Title: 'Anna nimi & lisää osallistujia',
    step1Desc: 'Avaa jaettu visa tai valitse valmis visa sovelluksesta. Vaihda "Minä"-nimen tilalle oma nimesi Osallistujat-välilehdellä tai lisää muita pelaajia samalle laitteelle. Valitse Lapsi 👶 tai Aikuinen 🧑 saadaksesi sopivat kysymykset.',
    step2Title: 'Kierrä reitti & vastaa kysymyksiin',
    step2Desc: 'Paina Aloita visa! Käytä karttaa, kompassia tai kysymyslistaa rastien löytämiseen. GPS-kysymykset avautuvat lähestyessäsi, ja järjestyksen ollessa päällä vastaat kysymyksestä 1 alkaen (1X2, pisteet, vapaa teksti tai vihjeporras).',
    step3Title: 'Lähetä vastaukset, katso tulokset & oikeat vastaukset',
    step3Desc: 'Tulokset-välilehdellä näet pistetilanteen ja kuljetun GPS-reitin. Jos pelaatte eri puhelimilla, valitse Lisää → Lähetä vastauksemme Quiz-masterille. Kun kaikki ovat vastanneet (tai salasanalla), oikeat vastaukset avautuvat.',
    footer: 'Asetukset ja uusien visojen luonti löytyvät Muokkaa-valikosta (vaatii sovelluksen salasanan).'
  },
  is: {
    title: 'Hvernig virkar þetta?',
    subtitle: 'Hlutverk og hvernig á að taka þátt í ratleiknum',
    introBadge: 'Almennt',
    introTitle: 'Hlutverk Quiz-master',
    introDesc: 'Quiz-master undirbýr leiðina undir Breyta eða Bókasafn (spurningar, valfrjálsar GPS-stöðvar, röð og lykilorð) og deilir hlekk með þátttakendum. Þið getið gengið saman með eitt tæki eða hver í sínum síma – þá senda þátttakendur svör sín til Quiz-master sem tekur saman niðurstöður og opnar rétt svör.',
    step1Title: 'Skrifaðu nafn & bættu við þátttakendum',
    step1Desc: 'Opnaðu deilt quiz eða veldu tilbúið í appinu. Breyttu „Ég“ í þitt raunverulega nafn undir Þátttakendur, eða bættu við fleiri leikmönnum/liðum á sama tæki. Veldu Barn 👶 eða Fullorðinn 🧑 fyrir viðeigandi spurningar.',
    step2Title: 'Gakktu leiðina & svaraðu spurningum',
    step2Desc: 'Ýttu á Byrja quiz! Notaðu kortið, áttavitann eða spurningalistann til að finna stöðvarnar. GPS-spurningar opnast þegar þú nálgast og ef föst röð er virk svarar þú frá spurningu 1 (1X2, stig, texti eða vísbendingastigi).',
    step3Title: 'Sendu svör, skoðaðu niðurstöður & rétt svör',
    step3Desc: 'Undir Niðurstöður sérðu stigatöfluna og gengna GPS-leið. Ef spilað er í sitt hvorum símanum velurðu Fleira → Senda okkar svör til Quiz-master. Þegar allir hafa svarað (eða með lykilorði) opnast réttu svörin.',
    footer: 'Stillingar og gerð nýrra spurningakeppna eru undir Breyta (krefst lykilorðs).'
  },
  se: {
    title: 'Mo dat doaibmá?',
    subtitle: 'Rollat ja mo oassálastit gižžui',
    introBadge: 'Oppalaččat',
    introTitle: 'Quiz-master rolla',
    introDesc: 'Quiz-master ráhkkana johtolaga Doaimmat dahje Girjerádju vuolde (gažaldagat, vejolaš GPS-stašuvnnat, ortnet ja beassansátni) ja juohká liŋkka oasseváldiide. Sáhtát vázzit ovttas ovtta telefovnnain dahje juohkehaš iežas mobiillain – dalle oasseváldit sáddejit vástádusaideaset Quiz-masterii, gii čohkke bohtosiid ja rahpá rievttes vástádusaid.',
    step1Title: 'Čále nama & lasit oasseváldiid',
    step1Desc: 'Raba juhkkojuvvon quiza dahje vállje gárvves quiza áppas. Rievdadit «Mon» iežat albma namman Oasseváldit vuolde, dahje lasit eanet olbmuid/joavkkuid seamma ovttadagas. Vállje Mánná 👶 dahje Rávis 🧑 vai buohkat ožžot heivvolaš gažaldagaid.',
    step2Title: 'Váccát johtolaga & vástit gažaldagaide',
    step2Desc: 'Deaddil Álggat quiza! Geavat kártta, kompássa dahje gažaldatlisttu gávdnat stašuvnnaid. GPS-gažaldagat rahpasit go boađát lahka, ja jus ortnet gáibiduvvo de vástidat gažaldat 1 rájes (1X2, čuoggát, friteaksta dahje čuovgaceahkki).',
    step3Title: 'Sádde vástádusaid, geahča bohtosiid & rievttes vástádusaid',
    step3Desc: 'Bohtosat vuolde oainnát čuoggátávvala ja vádjolan GPS-johtolaga. Jus speallabehtet iešguđet mobiillain, vállje Eambbo → Sádde min vástádusaid Quiz-masterii. Go buohkat leat vástidan (dahje beassansániin) rahpasit rievttes vástádusat.',
    footer: 'Heivehusat ja ođđa quizat gávdnojit Doaimmat vuolde (gáibida áppa beassansáni).'
  },
  et: {
    title: 'Kuidas see töötab?',
    subtitle: 'Rollid ja kuidas viktoriinirajal osaleda',
    introBadge: 'Üldine',
    introTitle: 'Quiz-masteri roll',
    introDesc: 'Quiz-master valmistab raja ette jaotises Muuda või Raamatukogu (küsimused, valikulised GPS-punktid, järjekord ja parool) ning jagab osalejatele linki. Võite jalutada koos ühe seadmega või mängida igaüks oma telefonis – siis saadavad osalejad oma vastused Quiz-masterile, kes kogub tulemused kokku ja avab õiged vastused.',
    step1Title: 'Sisesta nimi & lisa osalejad',
    step1Desc: 'Ava jagatud viktoriinilink või vali viktoriin rakendusest. Muuda "Mina" oma pärisnimeks jaotises Osalejad või lisa samasse seadmesse rohkem mängijaid/tiime. Vali Laps 👶 või Täiskasvanu 🧑 sobivate küsimuste saamiseks.',
    step2Title: 'Läbi rada & vasta küsimustele',
    step2Desc: 'Vajuta Alusta viktoriini! Kasuta punktide leidmiseks kaarti, kompassi või küsimuste loendit. GPS-küsimused avanevad lähenemisel ning järjestuse nõudel vastad alates 1. küsimusest (1X2, punktid, vabatekst või vihjeredel).',
    step3Title: 'Saada vastused, vaata tulemusi & õigeid vastuseid',
    step3Desc: 'Jaotises Tulemused näed edetabelit ja läbitud GPS-teekonda. Kui mängite eraldi telefonides, vali Rohkem → Saada meie vastused Quiz-masterile. Kui kõik on vastanud (või viktoriini parooliga), avanevad õiged vastused.',
    footer: 'Seaded ja uute viktoriinide loomine asuvad jaotises Muuda (nõuab rakenduse parooli).'
  },
  lv: {
    title: 'Kā tas darbojas?',
    subtitle: 'Lomas un kā piedalīties viktorīnas pastaigā',
    introBadge: 'Vispārīgi',
    introTitle: 'Quiz-master loma',
    introDesc: 'Quiz-master sagatavo maršrutu sadaļā Rediģēt vai Bibliotēka (jautājumus, izvēles GPS punktus, secību un paroli) un kopīgo saiti ar dalībniekiem. Varat iet kopā ar vienu ierīci vai spēlēt katrs savā telefonā – tad dalībnieki nosūta atbildes Quiz-master, kurš apkopo rezultātus un atbloķē pareizās atbildes.',
    step1Title: 'Ievadi vārdu & pievieno dalībniekus',
    step1Desc: 'Atver kopīgoto saiti vai izvēlies viktorīnu lietotnē. Nomaini "Es" uz savu īsto vārdu sadaļā Dalībnieki vai pievieno vairāk spēlētāju/komandu vienā ierīcē. Izvēlies Bērns 👶 vai Pieaugušais 🧑 piemērotiem jautājumiem.',
    step2Title: 'Dodies maršrutā & atbildi uz jautājumiem',
    step2Desc: 'Nospied Sākt viktorīnu! Izmanto karti, kompasu vai sarakstu, lai atrastu punktus. GPS jautājumi atveras, kad pietuvojies, un secības režīmā atbildi no 1. jautājuma (1X2, punkti, brīvais teksts vai pavedienu kāpnes).',
    step3Title: 'Nosūti atbildes, skati rezultātus & pareizās atbildes',
    step3Desc: 'Sadaļā Rezultāti redzēsi punktu tabulu un noieto GPS maršrutu. Spēlējot atsevišķos telefonos, izvēlies Vairāk → Iesniegt mūsu atbildes Quiz-master. Kad visi ir atbildējuši (vai ar paroli), atveras pareizās atbildes.',
    footer: 'Iestatījumi un jaunu viktorīnu izveide pieejama sadaļā Rediģēt (nepieciešama lietotnes parole).'
  },
  lt: {
    title: 'Kaip tai veikia?',
    subtitle: 'Vaidmenys ir kaip dalyvauti viktorinos žygyje',
    introBadge: 'Bendra',
    introTitle: 'Quiz-master vaidmuo',
    introDesc: 'Quiz-master paruošia maršrutą skiltyje Redaguoti arba Biblioteka (klausimus, pasirinktines GPS stoteles, tvarką ir slaptažodį) ir pasidalija nuoroda su dalyviais. Galite eiti kartu su vienu įrenginiu arba žaisti kiekvienas savo telefone – tuomet dalyviai išsiunčia atsakymus Quiz-master, kuris surenka rezultatus ir atrakina teisingus atsakymus.',
    step1Title: 'Įrašykite vardą & pridėkite dalyvių',
    step1Desc: 'Atidarykite bendrintą nuorodą arba pasirinkite viktoriną programėlėje. Pakeiskite „Aš“ į savo tikrą vardą skiltyje Dalyviai arba pridėkite daugiau žaidėjų/komandų tame pačiame įrenginyje. Pasirinkite Vaikas 👶 arba Suaugęs 🧑 pritaikytiems klausimams.',
    step2Title: 'Eikite maršrutu & atsakykite į klausimus',
    step2Desc: 'Paspauskite Pradėti viktoriną! Naudokitės žemėlapiu, kompasu ar klausimų sąrašu stotelėms rasti. GPS klausimai atrakinami priartėjus, o esant eiliškumui atsakinėkite nuo 1 klausimo (1X2, taškai, laisvas tekstas arba užuominų kopėčios).',
    step3Title: 'Siųskite atsakymus, peržiūrėkite rezultatus & raktą',
    step3Desc: 'Skiltyje Rezultatai matysite turnyrinę lentelę ir nueitą GPS kelią. Žaisdami atskirais telefonais pasirinkite Daugiau → Pateikti mūsų atsakymus Quiz-master. Visiems atsakius (arba įvedus slaptažodį), atrakinami teisingi atsakymai.',
    footer: 'Nustatymai ir naujų viktorinų kūrimas pasiekiami skiltyje Redaguoti (reikalingas programėlės slaptažodis).'
  },
  uk: {
    title: 'Як це працює?',
    subtitle: 'Ролі та правила участі у вікторині-прогулянці',
    introBadge: 'Загальне',
    introTitle: 'Роль Quiz-master',
    introDesc: 'Quiz-master готує маршрут у розділі Редагувати або Бібліотека (запитання, за бажанням GPS-станції, порядок і пароль) та ділиться посиланням з учасниками. Можна йти разом з одним пристроєм або грати кожному зі свого телефону — тоді учасники надсилають відповіді Quiz-master, який збирає результати й відкриває правильні відповіді.',
    step1Title: 'Вкажіть ім’я та додайте учасників',
    step1Desc: 'Відкрийте спільне посилання або виберіть вікторину в додатку. Змініть «Я» на своє справжнє ім’я в розділі Учасники або додайте ще гравців чи команди на одному пристрої. Оберіть Дитина 👶 або Дорослий 🧑, щоб отримати відповідні запитання.',
    step2Title: 'Пройдіть маршрут і дайте відповіді',
    step2Desc: 'Натисніть Почати вікторину! Користуйтеся картою, компасом або списком, щоб знаходити станції. GPS-запитання розблоковуються поблизу, а за увімкненої черговості відповідайте з 1-го запитання (1X2, бали, вільний текст або драбинка підказок).',
    step3Title: 'Надішліть відповіді, перегляньте результати та ключі',
    step3Desc: 'У розділі Результати видно таблицю балів і пройдений GPS-маршрут. Якщо граєте з різних телефонів, оберіть Більше → Надіслати наші відповіді Quiz-master. Коли всі дадуть відповідь (або за паролем), відкриються правильні відповіді.',
    footer: 'Налаштування та створення нових вікторин доступні в розділі Редагувати (потрібен пароль додатка).'
  },
  de: {
    title: 'So funktioniert’s',
    subtitle: 'Rollen und Teilnahme an der Quiz-Runde',
    introBadge: 'Allgemein',
    introTitle: 'Die Rolle des Quiz-Masters',
    introDesc: 'Der Quiz-Master bereitet das Quiz unter Bearbeiten oder Bibliothek vor (Fragen, optionale GPS-Stationen, Reihenfolge und Passwort) und teilt den Link mit den Teilnehmenden. Ihr könnt gemeinsam auf einem Gerät spielen oder auf eigenen Handys – dann senden die Teilnehmenden ihre Antworten an den Quiz-Master, der alles auswertet und die Lösungen freischaltet.',
    step1Title: 'Namen eingeben & Teilnehmende hinzufügen',
    step1Desc: 'Öffne ein geteiltes Quiz oder wähle eines in der App. Ändere „Ich“ unter Teilnehmende in deinen Namen oder füge weitere Personen/Teams hinzu. Wähle Kind 👶 oder Erwachsener 🧑 für passende Fragen.',
    step2Title: 'Runde gehen & Fragen beantworten',
    step2Desc: 'Tippe auf Quiz starten! Nutze Karte, Kompass oder Fragenliste, um die Stationen zu finden. GPS-Fragen werden in der Nähe freigeschaltet, und bei fester Reihenfolge antwortest du ab Frage 1 (1X2, Punkte, Freitext oder Hinweisleiter).',
    step3Title: 'Antworten senden, Ergebnisse & Lösungen',
    step3Desc: 'Unter Ergebnisse siehst du Punktestand und GPS-Route. Spielt ihr auf getrennten Handys, sende deine Antworten über Mehr → Unsere Antworten senden an den Quiz-Master. Sobald alle fertig sind (oder mit dem Quiz-Passwort), werden die Lösungen freigeschaltet.',
    footer: 'Einstellungen und neue Quizze sind unter Bearbeiten verfügbar (App-Passwort erforderlich).'
  },
  fr: {
    title: 'Comment ça marche',
    subtitle: 'Rôles et participation à la balade-quiz',
    introBadge: 'Général',
    introTitle: 'Le rôle du Quiz-master',
    introDesc: 'Le Quiz-master prépare le parcours dans Édition ou Bibliothèque (questions, balises GPS, ordre et mot de passe) puis partage un lien avec les participants. Vous pouvez jouer ensemble sur un seul téléphone ou chacun sur le sien : les participants envoient alors leurs réponses au Quiz-master, qui rassemble les résultats et déverrouille le corrigé.',
    step1Title: 'Indiquer son nom et ajouter des participants',
    step1Desc: 'Ouvrez un quiz partagé ou choisissez-en un dans l’application. Remplacez « Moi » par votre vrai nom dans Participants, ou ajoutez d’autres joueurs. Choisissez Enfant 👶 ou Adulte 🧑 pour des questions adaptées.',
    step2Title: 'Parcourir le sentier et répondre',
    step2Desc: 'Appuyez sur Démarrer le quiz ! Utilisez la carte, la boussole ou la liste pour trouver les stations. Les questions géolocalisées se débloquent à proximité (1X2, points, texte libre ou indices).',
    step3Title: 'Envoyer les réponses, voir résultats et corrigé',
    step3Desc: 'Dans Résultats, consultez le classement et votre tracé GPS. Sur des téléphones séparés, utilisez Plus → Envoyer nos réponses pour transmettre vos réponses au Quiz-master. Le corrigé se débloque une fois que tous ont répondu ou avec le mot de passe.',
    footer: 'Les paramètres et la création de quiz sont disponibles sous Édition (nécessite le mot de passe de l\'application).'
  },
  it: {
    title: 'Come funziona',
    subtitle: 'Ruoli e come partecipare alla passeggiata-quiz',
    introBadge: 'Generale',
    introTitle: 'Il ruolo del Quiz-master',
    introDesc: 'Il Quiz-master prepara il percorso in Modifica o Biblioteca (domande, eventuali stazioni GPS, ordine e password) e condivide un link con i partecipanti. Potete giocare insieme su un solo dispositivo oppure ognuno sul proprio telefono: in tal caso i partecipanti inviano le risposte al Quiz-master, che raccoglie i risultati e sblocca le soluzioni.',
    step1Title: 'Inserisci il nome e aggiungi partecipanti',
    step1Desc: 'Apri un quiz condiviso o scegline uno nell’app. Cambia "Io" con il tuo vero nome in Partecipanti oppure aggiungi altri giocatori o squadre sullo stesso dispositivo. Scegli Bambino 👶 o Adulto 🧑 per domande adatte all’età.',
    step2Title: 'Segui il percorso e rispondi',
    step2Desc: 'Tocca Avvia il quiz! Usa mappa, bussola o elenco per trovare le stazioni. Le domande GPS si sbloccano avvicinandoti e, se è attivo l’ordine sequenziale, rispondi dalla domanda 1 in poi (1X2, punti, testo libero o indizi).',
    step3Title: 'Invia risposte, vedi risultati e soluzioni',
    step3Desc: 'In Risultati vedi la classifica e il tracciato GPS percorso. Se giocate su telefoni separati, apri Altro → Invia le nostre risposte al Quiz-master. Quando tutti hanno risposto (o con la password del quiz), le soluzioni si sbloccano.',
    footer: 'Impostazioni e creazione di nuovi quiz sono disponibili in Modifica (richiede la password dell’app).'
  },
  es: {
    title: 'Cómo funciona',
    subtitle: 'Roles y cómo participar en el recorrido',
    introBadge: 'General',
    introTitle: 'El rol del Quiz-master',
    introDesc: 'El Quiz-master prepara la ruta en Editar o Biblioteca (preguntas, estaciones GPS opcionales, orden y contraseña) y comparte un enlace con los participantes. Podéis jugar juntos en un mismo móvil o cada uno en el suyo: en ese caso los participantes envían sus respuestas al Quiz-master, quien reúne los resultados y desbloquea las soluciones.',
    step1Title: 'Escribir nombre y añadir participantes',
    step1Desc: 'Abre un cuestionario compartido o elige uno en la app. Cambia "Yo" por tu nombre real en Participantes, o añade más jugadores/equipos. Elige Niño 👶 o Adulto 🧑 para recibir preguntas adaptadas.',
    step2Title: 'Recorrer la ruta y responder',
    step2Desc: 'Pulsa ¡Iniciar cuestionario! Usa el mapa, la brújula o la lista para encontrar las estaciones. Las preguntas con GPS se desbloquean al acercarte (1X2, puntos, texto libre o pistas).',
    step3Title: 'Enviar respuestas, ver resultados y soluciones',
    step3Desc: 'En Resultados verás la clasificación y tu ruta GPS. Si jugáis en móviles distintos, usa Más → Enviar nuestras respuestas para enviarlas al Quiz-master. Las soluciones se desbloquean al terminar todos o con la contraseña.',
    footer: 'La configuración y creación de cuestionarios están disponibles en Editar (requiere contraseña de la aplicación).'
  }
};

export const HowItWorksModal: React.FC<HowItWorksModalProps> = ({ isOpen, onClose, lang }) => {
  if (!isOpen) return null;

  const c = CONTENT[lang] || CONTENT.en;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-[2rem] sm:rounded-[3rem] shadow-2xl border border-slate-200 overflow-hidden max-w-lg w-full"
        >
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-6 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-3">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black">{c.title}</h3>
            <p className="text-xs text-indigo-100 font-medium mt-1">
              {c.subtitle}
            </p>
          </div>

          <div className="p-6 space-y-3.5 max-h-[64vh] overflow-y-auto">
            {/* General Intro: Quiz-master's role */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-purple-50/80 border border-purple-200/80">
              <div className="w-10 h-10 bg-purple-600 text-white rounded-xl flex items-center justify-center shrink-0 shadow-md">
                <Crown className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-purple-200/80 text-purple-900">
                    {c.introBadge}
                  </span>
                  <h4 className="font-black text-sm text-slate-800">
                    {c.introTitle}
                  </h4>
                </div>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  {c.introDesc}
                </p>
              </div>
            </div>

            {/* Step 1 */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100">
              <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center shrink-0 font-black text-sm shadow-md">
                1
              </div>
              <div className="space-y-1">
                <h4 className="font-black text-sm text-slate-800 flex items-center gap-2">
                  <Users className="w-4 h-4 text-indigo-600" />
                  {c.step1Title}
                </h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  {c.step1Desc}
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-amber-50/70 border border-amber-100">
              <div className="w-10 h-10 bg-amber-500 text-white rounded-xl flex items-center justify-center shrink-0 font-black text-sm shadow-md">
                2
              </div>
              <div className="space-y-1">
                <h4 className="font-black text-sm text-slate-800 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-600" />
                  {c.step2Title}
                </h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  {c.step2Desc}
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100">
              <div className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center shrink-0 font-black text-sm shadow-md">
                3
              </div>
              <div className="space-y-1">
                <h4 className="font-black text-sm text-slate-800 flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-emerald-600" />
                  {c.step3Title}
                </h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  {c.step3Desc}
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-100 space-y-3">
            <div className="text-center text-[10px] text-slate-400 font-medium space-y-1">
              <p>&copy; 2026 B-G Luttrén &bull; {c.footer}</p>
              <div>
                <a 
                  href="mailto:bo-goran@luttren.nu?subject=FamilyQuizPWA"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-black text-indigo-600 hover:text-indigo-800 transition-colors bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-xl border border-indigo-100 mt-1"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>bo-goran@luttren.nu</span>
                </a>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black text-xs uppercase shadow-md transition-all active:scale-95"
            >
              {t(lang, 'confirm')}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
