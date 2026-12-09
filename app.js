// Instellingen voor het SVG-element en het middenpunt van de cirkel.
const ns = 'http://www.w3.org/2000/svg';
const cx = 410;
const cy = 410;
const outer = 322;
const ringOuter = 370;
const wheelRotation = -33;

// Elf onderwerpen met hun naam en hoekbereik binnen de cirkel.
const topics = [
  {
    n: 1, title: '(On)gewenste\nomgangsvormen', a: -90, b: -57,
    area: 'Sociaal & Gedrag', areaKey: 'social',
    about: 'Gedrag, interacties en sociale dynamieken waarbij personen zich sociaal onveilig, ongewenst behandeld, geïntimideerd of bedreigd kunnen voelen.',
    includes: 'Intimidatie, pesten, discriminatie, fysieke agressie, mentale agressie, stalking, grensoverschrijdend gedrag, uitsluiting en andere ongewenste omgangsvormen (OOV).',
    scope: 'De focus ligt op gedrag tussen personen en de sociale impact daarvan. Incidenten waarbij fysiek letsel, ongevallen of onveilige fysieke omstandigheden centraal staan, vallen onder fysieke veiligheid. Relevante Arbo- of PSA-aspecten kunnen aanvullend als label of dimensie worden geregistreerd.',
    categories: ['Intimidatie', 'Pesten', 'Discriminatie', 'Fysieke agressie', 'Mentale agressie', 'Stalking', 'Ongewenst werk- of leerklimaat', 'Vergelding / Retaliatie', 'Stagediscriminatie']
  },
  {
    n: 2, title: 'Zorgwekkend\ngedrag', a: -57, b: -24,
    area: 'Sociaal & Gedrag', areaKey: 'social',
    about: 'Signalen, gedragingen of situaties die aanleiding geven tot zorgen over welzijn, veiligheid, escalatie of maatschappelijke ontregeling, waarbij vroegsignalering en passende opvolging centraal staan.',
    includes: 'Psychisch ontregelend gedrag, dreigend gedrag, escalatiegedrag, radicalisering, extremistische signalen, suïcidaliteit, ernstige welzijnssignalen, zorgmijding en andere situaties waarbij sprake is van zorgwekkend gedrag van studenten of andere betrokkenen.',
    scope: 'De focus ligt op signalering, zorg en potentiële veiligheids- of welzijnsrisico’s. Incidenten waarbij bewust grensoverschrijdend gedrag tussen personen centraal staat, vallen eerder onder sociale veiligheid. Incidenten waarbij normschending, fraude of opzettelijk ongewenst handelen centraal staat, vallen onder integriteit & compliance.',
    categories: ['Psychisch ontregelend gedrag', 'Dreigend gedrag', 'Radicalisering en extremisme', 'Suïcidaliteit', 'Zorgmijding', 'Ernstige welzijnssignalen', 'Huiselijk geweld']
  },
  {
    n: 3, title: 'Publieks- en\nomgevingsveiligheid', a: -24, b: 9,
    area: 'Fysiek & Omgeving', areaKey: 'physical',
    about: 'Incidenten waarbij de veiligheid, orde of het veiligheidsgevoel binnen publieke, collectieve of omgevingsgerichte contexten centraal staat.',
    includes: 'Veiligheidsincidenten tijdens evenementen, protesten en demonstraties, crowd safety, dreiging richting bezoekers of externen, verstoringen met impact op de omgeving, escalaties in publieke ruimtes, ongeoorloofde toegang, onbevoegde aanwezigheid op campuslocaties, overlastsituaties en situaties waarbij de veiligheid van grotere groepen of de directe omgeving in het geding komt.',
    scope: 'De focus ligt op collectieve veiligheidsdynamiek, publieke ruimtes en veiligheidsimpact op de omgeving. Incidenten waarbij individuele fysieke risico’s of letsel centraal staan, vallen onder fysieke veiligheid. Incidenten waarbij gedrag tussen personen centraal staat, vallen onder sociale veiligheid.',
    categories: ['Evenementveiligheid', 'Protesten en demonstraties', 'Crowd safety', 'Dreiging richting bezoekers of externen', 'Ongeoorloofde toegang', 'Onbevoegde aanwezigheid op campuslocaties', 'Drugsoverlast']
  },
  {
    n: 4, title: 'Fysieke\nveiligheid', a: 9, b: 42,
    area: 'Fysiek & Omgeving', areaKey: 'physical',
    about: 'Situaties waarbij personen risico lopen op fysieke schade, letsel of gezondheidsklachten door onveilige omstandigheden, incidenten of fysieke risico’s.',
    includes: 'Arbeidsongevallen, letsel, brand- en calamiteitenincidenten, gebouw- en facilitaire veiligheidsissues, ergonomische belasting, machineveiligheid, laboratoriumincidenten, gevaarlijke situaties in praktijk- of leeromgevingen en incidenten met gevaarlijke stoffen.',
    scope: 'De focus ligt op fysieke risico’s, onveilige omstandigheden en fysieke gevolgen voor personen. Incidenten waarbij gedrag of interactie tussen personen centraal staat, vallen onder sociale veiligheid.',
    categories: ['Arbeidsongevallen', 'Onveilige situaties', 'Brand- en calamiteitenincidenten', 'Gebouw- en facilitaire veiligheid', 'Ergonomische belasting', 'Machineveiligheid', 'Laboratoriumincidenten', 'Gevaarlijke stoffen']
  },
  {
    n: 5, title: 'Milieu', a: 42, b: 75,
    area: 'Fysiek & Omgeving', areaKey: 'physical',
    about: 'Incidenten waarbij schade of risico ontstaat voor milieu, leefomgeving of ecologische veiligheid.',
    includes: 'Lekkages en lozingen, gevaarlijke afvalstromen, bodem- of waterverontreiniging, emissies, incidenten met gevaarlijke stoffen, milieuovertredingen, energieverstoringen met milieu-impact en andere risico’s met betrekking tot bescherming van natuur en leefomgeving.',
    scope: 'De focus ligt op milieuschade, ecologische impact en milieubeveiliging. Incidenten waarbij fysieke risico’s of letsel van personen centraal staan, vallen onder fysieke veiligheid. Incidenten waarbij de nadruk ligt op collectieve veiligheidsimpact of openbare orde, vallen onder publieks- en omgevingsveiligheid.',
    categories: ['Lekkages en lozingen', 'Gevaarlijke afvalstromen', 'Bodemverontreiniging', 'Waterverontreiniging', 'Emissies', 'Incidenten met gevaarlijke stoffen', 'Milieuovertredingen']
  },
  {
    n: 6, title: 'Informatie-\nbeveiliging', a: 75, b: 108,
    area: 'Digitaal & Informatie', areaKey: 'digital',
    about: 'Incidenten waarbij de beschikbaarheid, integriteit of vertrouwelijkheid van systemen, netwerken of informatie in gevaar komt.',
    includes: 'Phishing, malware, ransomware, hacking, ongeautoriseerde toegang tot systemen, misbruik van accounts, beveiligingslekken, systeeminbraken, verlies van informatie, verstoringen van IT-systemen en andere cybersecurity- of beveiligingsincidenten.',
    scope: 'De focus ligt op de technische en organisatorische beveiliging van systemen en informatie. Incidenten waarbij persoonsgegevens en privacywetgeving centraal staan, vallen onder privacy & gegevensbescherming.',
    categories: ['Phishing', 'Malware', 'Ransomware', 'Hacking', 'Ongeautoriseerde toegang tot systemen', 'Misbruik van accounts', 'Beveiligingslekken', 'Systeeminbraken', 'Verlies van informatie', 'Verstoringen van IT-systemen', 'Schaduw-IT']
  },
  {
    n: 7, title: 'Privacy &\ngegevens-\nbescherming', a: 108, b: 141,
    area: 'Digitaal & Informatie', areaKey: 'digital',
    about: 'Incidenten waarbij persoonsgegevens onrechtmatig worden verwerkt, gedeeld, ingezien, verloren of onvoldoende beschermd.',
    includes: 'Datalekken, ongeoorloofde inzage in persoonsgegevens, verlies van persoonsgegevens, onrechtmatige verwerking van persoonsgegevens, schending van privacywetgeving, onjuiste gegevensdeling en andere incidenten met betrekking tot persoonsgegevens en privacyrechten.',
    scope: 'De focus ligt op persoonsgegevens, privacyrechten en naleving van privacywetgeving. Incidenten waarbij de nadruk ligt op technische beveiliging of cyberbedreiging zonder duidelijke privacycomponent, vallen onder informatiebeveiliging.',
    categories: ['Datalekken', 'Ongeoorloofde inzage in persoonsgegevens', 'Verlies van persoonsgegevens', 'Onrechtmatige verwerking van persoonsgegevens', 'Schending van privacywetgeving', 'Onjuiste gegevensdeling']
  },
  {
    n: 8, title: 'Kennis-\nveiligheid', a: 141, b: 174,
    area: 'Onderzoek & Kennis', areaKey: 'research',
    about: 'Incidenten waarbij gevoelige kennis, technologie, onderzoek of strategische samenwerking risico loopt op ongewenste overdracht, misbruik of beïnvloeding.',
    includes: 'Ongewenste kennisoverdracht, risico’s in internationale samenwerking, exportcontrolvraagstukken, dual use-risico’s, ongewenste toegang tot sensitieve kennis, buitenlandse beïnvloeding, ongewenste beïnvloeding binnen onderzoeks- of samenwerkingscontexten en andere risico’s met betrekking tot bescherming van strategische kennis en technologie.',
    scope: 'De focus ligt op bescherming van gevoelige kennis, strategische samenwerking en geopolitieke risico’s. Incidenten waarbij technische beveiliging van systemen of informatie centraal staat, vallen onder informatiebeveiliging. Incidenten waarbij wetenschappelijke normen of onderzoeksintegriteit centraal staan, vallen onder wetenschappelijke integriteit.',
    categories: ['Ongewenste kennisoverdracht', 'Risico’s in internationale samenwerking', 'Exportcontrolvraagstukken', 'Dual use-risico’s', 'Ongewenste toegang tot sensitieve kennis', 'Buitenlandse beïnvloeding', 'Ongewenste beïnvloeding binnen onderzoeks- of samenwerkingscontexten']
  },
  {
    n: 9, title: 'Wetenschappelijke\nintegriteit', a: 174, b: 207,
    area: 'Onderzoek & Kennis', areaKey: 'research',
    about: 'Verantwoord handelen binnen onderwijs, onderzoek en wetenschappelijke activiteiten.',
    includes: 'Plagiaat, datamanipulatie, fabricatie of falsificatie van onderzoeksresultaten, ongeoorloofd auteurschap, onzorgvuldig onderzoek, schending van onderzoeksnormen, misleiding binnen onderzoek en andere schendingen van wetenschappelijke integriteit.',
    scope: 'De focus ligt op normen, academische betrouwbaarheid en integriteit binnen onderzoek en onderwijs. Incidenten waarbij bescherming van gevoelige kennis, internationale samenwerking of geopolitieke risico’s centraal staan, vallen onder kennisveiligheid. Incidenten waarbij algemene normschending of ongewenst gedrag centraal staat buiten de onderzoekscontext, vallen onder integriteit & compliance.',
    categories: ['Datamanipulatie', 'Fabricatie van onderzoeksresultaten', 'Falsificatie van onderzoeksresultaten', 'Ongeoorloofd auteurschap', 'Onzorgvuldig onderzoek', 'Schending van onderzoeksnormen', 'Misleiding binnen onderzoek']
  },
  {
    n: 10, title: 'Financiële\nintegriteit', a: 207, b: 240,
    area: 'Naleving & Integriteit', areaKey: 'compliance',
    about: 'Incidenten waarbij financiële middelen, financiële rechtmatigheid en publieke verantwoording centraal staan.',
    includes: 'Fraude, misbruik van publieke middelen, onrechtmatige declaraties, corruptie, belangenverstrengeling met financiële component, aanbestedingsonregelmatigheden, subsidiemisbruik en andere financiële onregelmatigheden.',
    scope: 'De focus ligt op financiële middelen, financiële rechtmatigheid en publieke verantwoording. Incidenten waarbij algemene normschending of ongewenst gedrag centraal staat zonder duidelijke financiële component, vallen onder integriteit & compliance.',
    categories: ['Fraude', 'Misbruik van publieke middelen', 'Onrechtmatige declaraties', 'Corruptie', 'Belangenverstrengeling met financiële component', 'Aanbestedingsonregelmatigheden', 'Subsidiemisbruik']
  },
  {
    n: 11, title: 'Integriteit &\nCompliance', a: 240, b: 270,
    area: 'Naleving & Integriteit', areaKey: 'compliance',
    about: 'Normschendingen, ongewenst handelen of gedrag in strijd met interne regels, gedragscodes, wet- en regelgeving of professionele standaarden, waarbij de primaire impact ligt op de integriteit, cultuur of naleving binnen de organisatie. Incidenten waarbij sociale interactie, ongewenste omgangsvormen of grensoverschrijdend gedrag tussen personen centraal staan, vallen primair onder sociale veiligheid.',
    includes: 'Belangenverstrengeling zonder directe financiële component, misbruik van positie, schending van gedragscodes, ongewenste beïnvloeding, het bewust lekken of ongeoorloofd delen van vertrouwelijke interne informatie, niet naleven van interne procedures, compliance-afwijkingen en andere normschendingen.',
    scope: 'De focus ligt op normatief en professioneel handelen. Incidenten waarbij financiële middelen, financiële rechtmatigheid en publieke verantwoording centraal staan, vallen eerder onder financiële integriteit. Incidenten waarbij sociale interactie, ongewenste omgangsvormen of grensoverschrijdend gedrag tussen personen centraal staan, vallen eerder onder sociale veiligheid. Vandalisme valt onder publieks- en omgevingsveiligheid wanneer de nadruk ligt op opzettelijke normschending of vernieling; wanneer de impact primair ligt op publieke veiligheid, de openbare ruimte of de externe omgeving, valt het incident eerder onder publieks- en omgevingsveiligheid. Incidenten waarbij technische beveiliging van systemen, netwerken of informatie centraal staat, vallen onder informatiebeveiliging.',
    categories: ['Belangenverstrengeling', 'Misbruik van positie', 'Ongewenste beïnvloeding', 'Diefstal', 'Vandalisme', 'Bewust lekken van vertrouwelijke interne informatie', 'Niet naleven van interne procedures', 'Compliance-afwijkingen']
  }
];

const accountStorageKey = 'interactieve-grafiek-demo-accounts';
const rememberedAccountKey = 'interactieve-grafiek-demo-session';
const passwordIterations = 150000;
let demoUsers = {};
let activeUser = null;
let authStorageError = '';
let trackingSince = null;

function createDefaultStats() {
  return {
    playTimeMs: 0,
    sessions: 0,
    topicOpens: 0,
    topicViews: Array(topics.length).fill(0),
    topicConsequences: Array.from({ length: topics.length }, () => ({ red: 0, orange: 0, green: 0 })),
    markersPlaced: 0,
    resets: 0,
    consequences: { red: 0, orange: 0, green: 0 }
  };
}

function normalizeStats(savedStats = {}) {
  const defaults = createDefaultStats();
  const savedStatsWithoutRoles = { ...savedStats };
  delete savedStatsWithoutRoles.topicRoles;
  const numberOrZero = value => Number.isFinite(Number(value)) && Number(value) > 0 ? Number(value) : 0;
  return {
    ...defaults,
    ...savedStatsWithoutRoles,
    playTimeMs: numberOrZero(savedStats.playTimeMs),
    sessions: numberOrZero(savedStats.sessions),
    topicOpens: numberOrZero(savedStats.topicOpens),
    markersPlaced: numberOrZero(savedStats.markersPlaced),
    resets: numberOrZero(savedStats.resets),
    topicViews: defaults.topicViews.map((_, index) => numberOrZero(savedStats.topicViews?.[index])),
    topicConsequences: defaults.topicConsequences.map((_, index) => ({
      red: numberOrZero(savedStats.topicConsequences?.[index]?.red),
      orange: numberOrZero(savedStats.topicConsequences?.[index]?.orange),
      green: numberOrZero(savedStats.topicConsequences?.[index]?.green)
    })),
    consequences: {
      red: numberOrZero(savedStats.consequences?.red),
      orange: numberOrZero(savedStats.consequences?.orange),
      green: numberOrZero(savedStats.consequences?.green)
    }
  };
}

try {
  const savedUsers = JSON.parse(localStorage.getItem(accountStorageKey) || '{}');
  if (!savedUsers || typeof savedUsers !== 'object' || Array.isArray(savedUsers)) {
    throw new Error('Ongeldige accountgegevens');
  }
  demoUsers = savedUsers;
  const rememberedEmail = localStorage.getItem(rememberedAccountKey);
  if (rememberedEmail && demoUsers[rememberedEmail]?.passwordHash && demoUsers[rememberedEmail]?.salt) {
    activeUser = demoUsers[rememberedEmail];
    activeUser.stats = normalizeStats(activeUser.stats);
    activeUser.stats.sessions++;
  }
} catch (error) {
  activeUser = null;
  authStorageError = 'Lokale accountgegevens konden niet worden gelezen. Wis de sitegegevens van deze pagina om opnieuw te beginnen.';
}

function showAccountMessage(message) {
  ['auth-message', 'stats-message'].forEach(id => {
    const element = document.getElementById(id);
    if (element) element.textContent = message;
  });
}

function saveDemoUsers() {
  if (authStorageError) {
    showAccountMessage(authStorageError);
    return false;
  }

  try {
    localStorage.setItem(accountStorageKey, JSON.stringify(demoUsers));
    return true;
  } catch (error) {
    showAccountMessage('Opslaan is mislukt. Controleer of browseropslag beschikbaar is.');
    return false;
  }
}

function passwordToHex(bytes) {
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
}

async function hashPassword(password, saltHex) {
  const salt = Uint8Array.from(saltHex.match(/.{2}/g), byte => parseInt(byte, 16));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const hash = await crypto.subtle.deriveBits({
    name: 'PBKDF2',
    salt,
    iterations: passwordIterations,
    hash: 'SHA-256'
  }, key, 256);
  return passwordToHex(hash);
}

function hashesMatch(first, second) {
  if (first.length !== second.length) return false;
  let difference = 0;
  for (let index = 0; index < first.length; index++) {
    difference |= first.charCodeAt(index) ^ second.charCodeAt(index);
  }
  return difference === 0;
}

const authScreen = document.getElementById('auth-screen');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const loginTab = document.getElementById('login-tab');
const signupTab = document.getElementById('signup-tab');
const authTitle = document.getElementById('auth-title');
const authMessage = document.getElementById('auth-message');

function setAuthMode(mode) {
  const isSignup = mode === 'signup';
  loginForm.hidden = isSignup;
  signupForm.hidden = !isSignup;
  loginTab.classList.toggle('active', !isSignup);
  signupTab.classList.toggle('active', isSignup);
  loginTab.setAttribute('aria-selected', String(!isSignup));
  signupTab.setAttribute('aria-selected', String(isSignup));
  authTitle.textContent = isSignup ? 'Account maken' : 'Welkom';
  authMessage.textContent = authStorageError;
}

loginTab.addEventListener('click', () => setAuthMode('login'));
signupTab.addEventListener('click', () => setAuthMode('signup'));

loginForm.addEventListener('submit', async event => {
  event.preventDefault();
  const email = loginForm.elements.email.value.trim().toLowerCase();
  const password = loginForm.elements.password.value;
  const user = demoUsers[email];
  if (!user || !user.salt || !user.passwordHash) {
    authMessage.textContent = 'E-mailadres of wachtwoord is onjuist.';
    return;
  }

  try {
    const hash = await hashPassword(password, user.salt);
    if (!hashesMatch(hash, user.passwordHash)) {
      authMessage.textContent = 'E-mailadres of wachtwoord is onjuist.';
      return;
    }
    localStorage.setItem(rememberedAccountKey, email);
    window.location.reload();
  } catch (error) {
    authMessage.textContent = 'Inloggen is niet gelukt. Controleer of browseropslag en Web Crypto beschikbaar zijn.';
  }
});

signupForm.addEventListener('submit', async event => {
  event.preventDefault();
  const email = signupForm.elements.email.value.trim().toLowerCase();
  const password = signupForm.elements.password.value;
  if (password.length < 8) {
    authMessage.textContent = 'Kies een wachtwoord van minimaal 8 tekens.';
    return;
  }
  if (demoUsers[email]) {
    authMessage.textContent = 'Voor dit e-mailadres bestaat al een account. Log in.';
    return;
  }

  try {
    const saltBytes = crypto.getRandomValues(new Uint8Array(16));
    const salt = passwordToHex(saltBytes);
    const passwordHash = await hashPassword(password, salt);
    demoUsers[email] = {
      email,
      salt,
      passwordHash,
      createdAt: new Date().toISOString(),
      stats: createDefaultStats()
    };
    if (!saveDemoUsers()) return;
    localStorage.setItem(rememberedAccountKey, email);
    window.location.reload();
  } catch (error) {
    authMessage.textContent = 'Account maken is niet gelukt. Controleer of browseropslag en Web Crypto beschikbaar zijn.';
  }
});

if (activeUser) {
  document.body.classList.add('is-authenticated');
  authScreen.hidden = true;
  trackingSince = document.visibilityState === 'visible' ? Date.now() : null;
  saveDemoUsers();
} else {
  authScreen.hidden = false;
  document.body.classList.remove('is-authenticated');
  if (authStorageError) authMessage.textContent = authStorageError;
}

const legacyDefaultMarkerData = [
  [2, -40, 'green'], [2, -16, 'red'], [3, -8, 'green'], [4, 25, 'green'],
  [5, 57, 'red'], [6, 62, 'orange'], [7, 82, 'green'], [7, 116, 'red'],
  [8, 153, 'green'], [9, 181, 'green'], [10, 210, 'orange'],
  [10, 226, 'green'], [11, 248, 'red'], [11, 258, 'orange'], [11, 268, 'green']
];
const roleDefinitions = {
  geen: { label: 'Speelt geen rol' },
  beperkt: { label: 'Speelt beperkte rol' },
  belangrijk: { label: 'Speelt belangrijke rol' }
};
const roleBands = [
  { role: 'geen', innerRadius: 112, outerRadius: 182 },
  { role: 'beperkt', innerRadius: 182, outerRadius: 252 },
  { role: 'belangrijk', innerRadius: 252, outerRadius: 322 }
];
const topicConsequences = activeUser?.stats.topicConsequences ||
  Array.from({ length: topics.length }, () => ({ red: 0, orange: 0, green: 0 }));
const markerElements = [];
let markersCleared = false;

function point(r, angle) {
  const radians = angle * Math.PI / 180;
  return [cx + r * Math.cos(radians), cy + r * Math.sin(radians)];
}

function rotatePosition(position, degrees) {
  const radians = degrees * Math.PI / 180;
  const dx = position.x - cx;
  const dy = position.y - cy;
  return {
    x: cx + dx * Math.cos(radians) - dy * Math.sin(radians),
    y: cy + dx * Math.sin(radians) + dy * Math.cos(radians)
  };
}

function arc(a, b, r) {
  const [x1, y1] = point(r, a);
  const [x2, y2] = point(r, b);
  return `M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2} Z`;
}

function annularSector(a, b, innerRadius, outerRadius) {
  const [outerX1, outerY1] = point(outerRadius, a);
  const [outerX2, outerY2] = point(outerRadius, b);
  const [innerX1, innerY1] = point(innerRadius, a);
  const [innerX2, innerY2] = point(innerRadius, b);
  return `M${outerX1} ${outerY1} A${outerRadius} ${outerRadius} 0 0 1 ${outerX2} ${outerY2} L${innerX2} ${innerY2} A${innerRadius} ${innerRadius} 0 0 0 ${innerX1} ${innerY1} Z`;
}

function getTopicTitle(topic) {
  return topic.title.replace(/\n/g, ' ').replace(/-(?!\s*en\b)\s/g, '').replace(/\s+/g, ' ');
}

const topicIconPaths = [
  'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-2.99 1.34-2.99 3S14.34 11 16 11zM8 11c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5.01 6.34 5.01 8 6.34 11 8 11zM8 13c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13zM16 13c-.29 0-.62.02-.97.05 1.16.84 1.97 1.98 1.97 3.45V19h7v-2.5c0-2.31-4.67-3.5-8-3.5z',
  'M3 3h18v13H3zM10 18h4v2h-4zM8 22h8v-2H8zM11 6h2v5h-2zM11 12h2v2h-2z',
  'M12 2 2 7v2h20V7L12 2zM4 11h3v8H4zM9 11h3v8H9zM14 11h3v8h-3zM19 11h2v8h-2zM2 20h20v2H2z',
  'M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 16-4-4 1.41-1.41L11 14.17l5.59-5.59L18 10l-7 7z',
  'M12 2C7 7 4 10.2 4 14a8 8 0 0 0 16 0c0-3.8-3-7-8-12zm-1 15-3-3 1.4-1.4 1.6 1.6 4.6-4.6L17 11l-6 6z',
  'M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM9 6a3 3 0 0 1 6 0v2H9zm3 11a2 2 0 1 1 0-4 2 2 0 0 1 0 4z',
  'M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-5.33 0-8 2.67-8 5v3h16v-3c0-2.33-2.67-5-8-5z',
  'M2 4c3-1 6-1 10 1 4-2 7-2 10-1v16c-4-1-7-1-10 1-3-2-6-2-10-1V4zm10 3v12M5 8c2-.5 4 0 5 1M15 9c1-.7 3-1.2 4-1',
  'M9 2h6v2h-1v4l6 10a3 3 0 0 1-2.6 4.5H6.6A3 3 0 0 1 4 18l6-10V4H9V2zm3 8-5 8h10l-5-8z',
  'M12 2v20M4 6h16M6 6 2 14h8L6 6zm12 0-4 8h8l-4-8zM7 18h10M4 21h16',
  'M4 3h16v18H4zM8 8l1.5 1.5L12 7M14 9h3M8 15l1.5 1.5L12 14M14 16h3'
];

let activeTopicIndex = null;

function updateTopicAnswerStatus() {
  if (activeTopicIndex === null) return;
  const marker = getMarkerForTopic(activeTopicIndex);
  const status = document.getElementById('topic-answer-status');
  status.dataset.complete = String(Boolean(marker));
  status.textContent = marker
    ? `Keuze: ${consequenceNames[marker.dataset.color]}`
    : 'Nog geen keuze';
}

function selectTopic(index) {
  hideTooltip();
  recordTopicView(index);
  activeTopicIndex = index;
  document.getElementById('previous-topic').disabled = index === 0;
  document.getElementById('next-topic').disabled = index === topics.length - 1;
  document.getElementById('copy-topic-status').textContent = '';
  document.getElementById('copy-topic-status').classList.remove('is-error');
  document.querySelectorAll('.sector').forEach((sector, i) => {
    sector.classList.toggle('active', i === index);
  });
  const topic = topics[index];
  const focus = document.getElementById('topic-focus');
  document.getElementById('topic-number').textContent = `THEMA ${String(topic.n).padStart(2, '0')}`;
  const topicArea = document.getElementById('topic-area');
  topicArea.textContent = topic.area;
  topicArea.dataset.area = topic.areaKey;
  document.getElementById('topic-title').textContent = getTopicTitle(topic);
  document.getElementById('topic-about').textContent = topic.about;
  document.getElementById('topic-includes').textContent = topic.includes;
  document.getElementById('topic-scope').textContent = topic.scope;
  document.getElementById('topic-categories').replaceChildren(...topic.categories.map(category => {
    const entry = document.createElement('li');
    entry.textContent = category;
    return entry;
  }));
  updateTopicAnswerStatus();
  focus.classList.add('is-open');
  focus.setAttribute('aria-hidden', 'false');
}

function navigateTopic(direction) {
  if (activeTopicIndex === null) return;
  const nextIndex = activeTopicIndex + direction;
  if (nextIndex >= 0 && nextIndex < topics.length) selectTopic(nextIndex);
}

document.getElementById('previous-topic').addEventListener('click', () => navigateTopic(-1));
document.getElementById('next-topic').addEventListener('click', () => navigateTopic(1));

document.getElementById('copy-topic').addEventListener('click', async () => {
  const status = document.getElementById('copy-topic-status');
  const topic = topics[activeTopicIndex];
  if (!topic) {
    status.textContent = 'Selecteer eerst een thema om de samenvatting te kopiëren.';
    status.classList.add('is-error');
    return;
  }
  const summary = [
    getTopicTitle(topic),
    `Gebied: ${topic.area}`,
    `Gaat over: ${topic.about}`,
    `Omvat: ${topic.includes}`,
    `Afbakening: ${topic.scope}`,
    `Categorieën: ${topic.categories.join(', ')}`
  ].join('\n\n');
  status.classList.remove('is-error');
  try {
    await navigator.clipboard.writeText(summary);
    status.textContent = 'Samenvatting gekopieerd.';
  } catch (error) {
    status.textContent = 'Kopiëren is niet gelukt. Controleer of klembordtoegang is toegestaan.';
    status.classList.add('is-error');
  }
});

function selectSurpriseTopic() {
  const otherTopics = topics.map((_, index) => index).filter(index => index !== activeTopicIndex);
  const unexploredTopics = otherTopics.filter(index => (activeUser?.stats.topicViews[index] ?? 0) === 0);
  const choices = unexploredTopics.length ? unexploredTopics : otherTopics;
  selectTopic(choices[Math.floor(Math.random() * choices.length)]);
}

document.getElementById('surprise-topic').addEventListener('click', selectSurpriseTopic);

const topicSearchForm = document.getElementById('topic-search-form');
const topicSearchInput = document.getElementById('topic-search');
const topicSearchStatus = document.getElementById('topic-search-status');
const topicSearchResults = document.getElementById('topic-search-results');

function normalizeSearchText(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function findMatchingTopics(query) {
  const searchTerm = normalizeSearchText(query.trim());
  if (!searchTerm) return [];
  return topics
    .map((topic, index) => ({
      topic,
      index,
      searchableText: normalizeSearchText([
        getTopicTitle(topic),
        topic.area,
        topic.about,
        topic.includes,
        topic.scope,
        ...topic.categories
      ].join(' '))
    }))
    .filter(result => result.searchableText.includes(searchTerm));
}

function openSearchedTopic(index) {
  selectTopic(index);
  topicSearchInput.value = '';
  topicSearchResults.replaceChildren();
  topicSearchResults.hidden = true;
  topicSearchStatus.textContent = 'Zoek op naam, gebied of categorie.';
}

function renderTopicSearch() {
  const matches = findMatchingTopics(topicSearchInput.value);
  topicSearchResults.replaceChildren();
  if (!topicSearchInput.value.trim()) {
    topicSearchStatus.textContent = 'Zoek op naam, gebied of categorie.';
    topicSearchResults.hidden = true;
    return matches;
  }
  if (!matches.length) {
    topicSearchStatus.textContent = 'Geen thema gevonden. Probeer een andere zoekterm.';
    topicSearchResults.hidden = true;
    return matches;
  }

  topicSearchStatus.textContent = `${matches.length} ${matches.length === 1 ? 'thema gevonden' : 'thema’s gevonden'}`;
  topicSearchResults.hidden = false;
  matches.forEach(({ topic, index }) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.className = 'topic-search-result';
    button.type = 'button';
    button.addEventListener('click', () => openSearchedTopic(index));

    const title = document.createElement('span');
    title.className = 'topic-search-result-title';
    title.textContent = getTopicTitle(topic);
    const area = document.createElement('span');
    area.className = 'topic-search-result-area';
    area.textContent = topic.area;
    button.append(title, area);
    item.appendChild(button);
    topicSearchResults.appendChild(item);
  });
  return matches;
}

topicSearchInput.addEventListener('input', renderTopicSearch);
topicSearchInput.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    topicSearchInput.value = '';
    renderTopicSearch();
  }
});
topicSearchForm.addEventListener('submit', event => {
  event.preventDefault();
  const firstMatch = findMatchingTopics(topicSearchInput.value)[0];
  if (firstMatch) openSearchedTopic(firstMatch.index);
  else renderTopicSearch();
});

document.getElementById('sectors').setAttribute('transform', `rotate(${wheelRotation} ${cx} ${cy})`);
document.getElementById('area-dividers').setAttribute('transform', `rotate(${wheelRotation} ${cx} ${cy})`);

function getTopicConsequenceDetail(topicIndex) {
  const counts = getConsequencesForTopic(topicIndex);
  const consequenceNamesByColor = [
    { color: 'red', name: 'rode', consequence: 'groot gevolg' },
    { color: 'orange', name: 'gele', consequence: 'gemiddeld gevolg' },
    { color: 'green', name: 'groene', consequence: 'nauwelijks of geen gevolg' }
  ];
  const details = consequenceNamesByColor
    .filter(item => counts[item.color] > 0)
    .map(item => `${counts[item.color]} ${item.name} ${counts[item.color] === 1 ? 'stip' : 'stippen'} (${item.consequence})`)
    .join(', ')
    .replace(/, ([^,]*)$/, ' en $1');
  const consequenceDetail = details.length
    ? `Gevolgstippen in dit veld: ${details}.`
    : 'Nog geen gevolgstippen in dit veld. Sleep een gekleurde stip naar het veld.';
  const markerLimitDetail = hasMarkerInTopic(topicIndex)
    ? 'Je kunt maar één stip per veld plaatsen.'
    : '';
  return [consequenceDetail, markerLimitDetail].filter(Boolean).join(' ');
}

topics.forEach((topic, index) => {
  const mid = (topic.a + topic.b) / 2;
  const visualMid = mid + wheelRotation;
  const sector = document.createElementNS(ns, 'path');
  sector.setAttribute('d', arc(topic.a, topic.b, outer));
  sector.setAttribute('class', 'sector');
  sector.dataset.topic = index;
  sector.setAttribute('tabindex', '0');
  sector.setAttribute('aria-describedby', 'consequence-tooltip');
  sector.addEventListener('click', () => selectTopic(index));
  sector.addEventListener('pointerenter', event => {
    showTooltip(event, getTopicTitle(topic), getTopicConsequenceDetail(index));
  });
  sector.addEventListener('pointermove', event => {
    if (consequenceTooltip.classList.contains('is-visible')) {
      showTooltip(event, getTopicTitle(topic), getTopicConsequenceDetail(index));
    }
  });
  sector.addEventListener('pointerleave', hideTooltip);
  sector.addEventListener('focus', () => {
    const rect = sector.getBoundingClientRect();
    showTooltip({
      clientX: rect.left + rect.width / 2,
      clientY: rect.top + rect.height / 2
    }, getTopicTitle(topic), getTopicConsequenceDetail(index));
  });
  sector.addEventListener('blur', hideTooltip);
  sector.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') selectTopic(index);
  });
  document.getElementById('sectors').appendChild(sector);

  roleBands.forEach(({ role, innerRadius, outerRadius }) => {
    const definition = roleDefinitions[role];
    const band = document.createElementNS(ns, 'path');
    band.setAttribute('d', annularSector(topic.a, topic.b, innerRadius, outerRadius));
    band.setAttribute('class', `role-band role-${role}`);
    band.dataset.topic = index;
    band.dataset.role = role;
    band.setAttribute('aria-hidden', 'true');

    const showRoleTooltip = event => {
      showTooltip(event, getTopicTitle(topic), definition.label);
    };
    band.addEventListener('pointerenter', showRoleTooltip);
    band.addEventListener('pointermove', event => {
      if (consequenceTooltip.classList.contains('is-visible')) showRoleTooltip(event);
    });
    band.addEventListener('pointerleave', hideTooltip);
    band.addEventListener('click', () => selectTopic(index));
    document.getElementById('sectors').appendChild(band);
  });

  const [labelX, labelY] = point(238, visualMid);
  const label = document.createElementNS(ns, 'text');
  label.setAttribute('x', labelX);
  label.setAttribute('y', labelY - (topic.title.includes('\n') ? 7 : 0));
  label.setAttribute('text-anchor', 'middle');
  label.setAttribute('class', index === 8 ? 'label small' : 'label');
  topic.title.split('\n').forEach((line, lineIndex) => {
    const tspan = document.createElementNS(ns, 'tspan');
    tspan.setAttribute('x', labelX);
    tspan.setAttribute('dy', lineIndex === 0 ? '0' : '15');
    tspan.textContent = line;
    label.appendChild(tspan);
  });
  document.getElementById('topic-labels').appendChild(label);

  const [iconX, iconY] = point(158, visualMid);
  const icon = document.createElementNS(ns, 'path');
  icon.setAttribute('d', topicIconPaths[index]);
  icon.setAttribute('transform', `translate(${iconX - 12} ${iconY - 12})`);
  icon.setAttribute('class', 'topic-icon');
  icon.setAttribute('aria-hidden', 'true');
  document.getElementById('topic-icons').appendChild(icon);

  const [numberX, numberY] = point(286, visualMid);
  const number = document.createElementNS(ns, 'text');
  number.setAttribute('x', numberX);
  number.setAttribute('y', numberY + 7);
  number.setAttribute('text-anchor', 'middle');
  number.setAttribute('class', 'number');
  number.textContent = topic.n;
  document.getElementById('topic-labels').appendChild(number);
});
topics.forEach(topic => {
  const [x, y] = point(outer, topic.a);
  const line = document.createElementNS(ns, 'line');
  line.setAttribute('x1', cx);
  line.setAttribute('y1', cy);
  line.setAttribute('x2', x);
  line.setAttribute('y2', y);
  line.setAttribute('class', 'spoke');
  document.getElementById('sectors').appendChild(line);
});

[-90, -24, 75, 141, 207].forEach(angle => {
  const [x1, y1] = point(outer, angle);
  const [x2, y2] = point(ringOuter, angle);
  const divider = document.createElementNS(ns, 'line');
  divider.setAttribute('x1', x1);
  divider.setAttribute('y1', y1);
  divider.setAttribute('x2', x2);
  divider.setAttribute('y2', y2);
  divider.setAttribute('class', 'area-divider');
  document.getElementById('area-dividers').appendChild(divider);
});

[
  { title: 'Sociaal & Gedrag', start: -123, end: -57 },
  { title: 'Fysiek & Omgeving', start: -57, end: 42 },
  { title: 'Digitaal & Informatie', start: 108, end: 42, reverse: true },
  { title: 'Onderzoek & Kennis', start: 174, end: 108, reverse: true },
  { title: 'Naleving & Integriteit', start: 174, end: 237 }
].forEach(({ title, start, end, reverse }, index) => {
  const radius = 347;
  const [startX, startY] = point(radius, start);
  const [endX, endY] = point(radius, end);
  const pathId = `area-label-path-${index}`;
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('id', pathId);
  path.setAttribute('d', `M${startX} ${startY} A${radius} ${radius} 0 0 ${reverse ? 0 : 1} ${endX} ${endY}`);
  document.getElementById('area-label-paths').appendChild(path);

  const label = document.createElementNS(ns, 'text');
  label.setAttribute('class', 'number ring-title');
  const textPath = document.createElementNS(ns, 'textPath');
  textPath.setAttribute('href', `#${pathId}`);
  textPath.setAttribute('startOffset', '50%');
  textPath.setAttribute('text-anchor', 'middle');
  textPath.textContent = title;
  label.appendChild(textPath);
  document.getElementById('area-labels').appendChild(label);
  textPath.setAttribute('textLength', String(label.getComputedTextLength() * 1.15));
  textPath.setAttribute('lengthAdjust', 'spacing');
});

const svg = document.getElementById('graph');
const markerGroup = document.getElementById('markers');
const resetButton = document.getElementById('reset-markers');
const processForm = document.getElementById('process-form');
const processInput = document.getElementById('process-name');
const processStatus = document.getElementById('process-status');
const completionStatus = document.getElementById('completion-status');
const topicProgress = document.getElementById('topic-progress');
const topicProgressFill = document.getElementById('topic-progress-fill');
const topicProgressLabel = document.getElementById('topic-progress-label');
const overviewButton = document.getElementById('overview-button');
const overviewPanel = document.getElementById('overview-panel');
const markerStorageKey = 'interactieve-grafiek-marker-posities';
let statsPanelOpen = false;
let versionHistoryLoaded = false;
let versionHistoryLoading = false;
let previousCompletionCount = null;
let completionConfetti = null;
markerGroup.setAttribute('transform', `rotate(${wheelRotation} ${cx} ${cy})`);

function formatPlayTime(milliseconds) {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours) return `${hours} uur ${minutes} min`;
  if (minutes) return `${minutes} min`;
  return `${seconds} sec`;
}

function renderStats() {
  if (!activeUser) return;
  const stats = activeUser.stats;
  document.getElementById('account-name').textContent = activeUser.email;
  document.getElementById('stats-user').textContent = activeUser.email;
  document.getElementById('stat-playtime').textContent = formatPlayTime(stats.playTimeMs);
  document.getElementById('stat-sessions').textContent = stats.sessions;
  document.getElementById('stat-topic-opens').textContent = stats.topicOpens;
  document.getElementById('stat-unique-topics').textContent =
    `${stats.topicViews.filter(views => views > 0).length} / ${topics.length}`;
  document.getElementById('stat-markers').textContent = stats.markersPlaced;
  document.getElementById('stat-resets').textContent = stats.resets;
  document.getElementById('stat-red').textContent = stats.consequences.red;
  document.getElementById('stat-orange').textContent = stats.consequences.orange;
  document.getElementById('stat-green').textContent = stats.consequences.green;

  const maxViews = Math.max(1, ...stats.topicViews);
  const topicList = document.getElementById('topic-stats');
  topicList.replaceChildren(...topics.map((topic, index) => {
    const item = document.createElement('li');
    const row = document.createElement('div');
    row.className = 'topic-stat-row';
    const title = document.createElement('span');
    title.textContent = getTopicTitle(topic);
    const count = document.createElement('strong');
    count.textContent = stats.topicViews[index];
    row.append(title, count);

    const track = document.createElement('div');
    track.className = 'topic-stat-track';
    const fill = document.createElement('div');
    fill.className = 'topic-stat-fill';
    fill.style.width = `${stats.topicViews[index] / maxViews * 100}%`;
    track.appendChild(fill);
    item.append(row, track);
    return item;
  }));
}

function recordTopicView(topicIndex) {
  if (!activeUser) return;
  activeUser.stats.topicOpens++;
  activeUser.stats.topicViews[topicIndex]++;
  saveDemoUsers();
  renderStats();
}

function recordMarkerPlacement(color, topicIndex = null) {
  if (!Object.hasOwn(consequenceNames, color)) return;
  if (topicIndex !== null && topicConsequences[topicIndex]) {
    topicConsequences[topicIndex][color]++;
  }
  if (!activeUser) return;
  activeUser.stats.topicConsequences = topicConsequences;
  activeUser.stats.markersPlaced++;
  activeUser.stats.consequences[color]++;
  saveDemoUsers();
  renderStats();
}

function getConsequencesForTopic(topicIndex) {
  const counts = { red: 0, orange: 0, green: 0 };
  markerElements.forEach(marker => {
    const position = { x: Number(marker.getAttribute('cx')), y: Number(marker.getAttribute('cy')) };
    const target = getDropTarget(position);
    if (target.topicIndex === topicIndex && Object.hasOwn(counts, marker.dataset.color)) {
      counts[marker.dataset.color]++;
    }
  });
  return counts;
}

function hasChoices() {
  return markerElements.length > 0 ||
    topicConsequences.some(counts => Object.values(counts).some(count => count > 0));
}

function commitPlayTime() {
  if (!activeUser || trackingSince === null || document.visibilityState !== 'visible') return;
  const now = Date.now();
  const elapsed = Math.max(0, now - trackingSince);
  trackingSince = now;
  if (!elapsed) return;
  activeUser.stats.playTimeMs += elapsed;
  saveDemoUsers();
  renderStats();
}

const versionRequestStorageKey = 'interactieve-grafiek-version-requests';

function loadVersionRequests() {
  try {
    const saved = JSON.parse(localStorage.getItem(versionRequestStorageKey) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function renderVersionRequests() {
  const list = document.getElementById('request-list');
  list.replaceChildren();
  const requests = loadVersionRequests();
  if (requests.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'request-item';
    empty.textContent = 'Nog geen opdrachten opgeslagen.';
    list.appendChild(empty);
    return;
  }
  requests.forEach(request => {
    const item = document.createElement('li');
    item.className = 'request-item';
    const title = document.createElement('strong');
    title.textContent = `Versie ${request.version ?? 1} · ${request.project} · ${request.client}`;
    const date = document.createElement('span');
    date.className = 'request-item-date';
    date.textContent = request.savedAt
      ? new Date(request.savedAt).toLocaleString('nl-NL', { dateStyle: 'medium', timeStyle: 'short' })
      : '';
    item.append(title, date);

    const categoryFields = [
      ['Inhoud', 'content'],
      ['Vorm & ontwerp', 'design'],
      ['Interactie', 'interaction'],
      ['Technisch', 'technical'],
      ['Oplevering', 'delivery']
    ];
    const categories = document.createElement('div');
    categories.className = 'request-categories';
    categoryFields.forEach(([label, key]) => {
      if (!request[key]) return;
      const category = document.createElement('section');
      category.className = 'request-category';
      const heading = document.createElement('h4');
      heading.textContent = label;
      const text = document.createElement('p');
      text.textContent = request[key];
      category.append(heading, text);
      categories.appendChild(category);
    });
    if (categories.children.length) item.appendChild(categories);

    if (request.changeSummary) {
      const change = document.createElement('p');
      change.className = 'request-change';
      change.textContent = `Wijziging: ${request.changeSummary}`;
      item.append(change);
    }
    if (request.notes) {
      const notes = document.createElement('p');
      notes.textContent = `Afbakening: ${request.notes}`;
      item.append(notes);
    }

    if (request.changes?.length) {
      const changes = document.createElement('ul');
      changes.className = 'request-diff';
      request.changes.forEach(changeText => {
        const change = document.createElement('li');
        change.textContent = changeText;
        changes.appendChild(change);
      });
      item.append(changes);
    }

    const clientViewButton = document.createElement('button');
    clientViewButton.type = 'button';
    clientViewButton.className = 'request-client-button';
    clientViewButton.textContent = 'Bekijk als klant';
    clientViewButton.addEventListener('click', () => showClientVersion(request));
    item.append(clientViewButton);
    list.appendChild(item);
  });
}

function saveVersionRequest(form) {
  const data = new FormData(form);
  const request = {
    project: String(data.get('project') || '').trim(),
    client: String(data.get('client') || '').trim(),
    content: String(data.get('content') || '').trim(),
    design: String(data.get('design') || '').trim(),
    interaction: String(data.get('interaction') || '').trim(),
    technical: String(data.get('technical') || '').trim(),
    delivery: String(data.get('delivery') || '').trim(),
    changeSummary: String(data.get('changeSummary') || '').trim(),
    notes: String(data.get('notes') || '').trim(),
    savedAt: new Date().toISOString()
  };
  const hasRequirements = ['content', 'design', 'interaction', 'technical', 'delivery']
    .some(key => request[key]);
  if (!request.project || !request.client || !hasRequirements) return false;
  const requests = loadVersionRequests();
  const previous = requests.find(saved =>
    saved.project?.trim() === request.project &&
    saved.client?.trim() === request.client
  );
  const labels = {
    content: 'Inhoud',
    design: 'Vorm en ontwerp',
    interaction: 'Interactie',
    technical: 'Technische eisen',
    delivery: 'Oplevering',
    notes: 'Afbakening'
  };
  request.version = (previous?.version ?? 0) + 1;
  request.changes = [];
  Object.entries(labels).forEach(([key, label]) => {
    const before = previous?.[key]?.trim() || '';
    const after = request[key].trim();
    if (!before && after) request.changes.push(`${label} toegevoegd`);
    else if (before && !after) request.changes.push(`${label} verwijderd`);
    else if (before !== after) request.changes.push(`${label} gewijzigd`);
  });
  if (request.changeSummary) request.changes.unshift(`Samenvatting: ${request.changeSummary}`);
  requests.unshift(request);
  try {
    localStorage.setItem(versionRequestStorageKey, JSON.stringify(requests.slice(0, 50)));
    return true;
  } catch {
    return false;
  }
}

function showClientVersion(request) {
  const view = document.getElementById('client-version-view');
  document.getElementById('client-version-title').textContent =
    `${request.project} · Versie ${request.version ?? 1}`;
  document.getElementById('client-version-meta').textContent =
    `Opdrachtgever: ${request.client} · ${request.savedAt
      ? new Date(request.savedAt).toLocaleString('nl-NL', { dateStyle: 'medium', timeStyle: 'short' })
      : 'Datum onbekend'}`;

  const categories = document.getElementById('client-version-categories');
  categories.replaceChildren();
  [
    ['Inhoud', 'content'],
    ['Vorm & ontwerp', 'design'],
    ['Interactie', 'interaction'],
    ['Technische eisen', 'technical'],
    ['Oplevering', 'delivery']
  ].forEach(([label, key]) => {
    if (!request[key]) return;
    const card = document.createElement('section');
    card.className = 'client-version-category';
    const heading = document.createElement('h4');
    heading.textContent = label;
    const text = document.createElement('p');
    text.textContent = request[key];
    card.append(heading, text);
    categories.appendChild(card);
  });

  const change = document.getElementById('client-version-change');
  change.textContent = request.changeSummary
    ? `Wat is gewijzigd: ${request.changeSummary}`
    : request.notes
      ? `Afbakening: ${request.notes}`
      : 'Dit is de eerste opgeslagen versie van de eisen.';
  view.hidden = false;
  document.getElementById('client-version-close').focus();
}

function setStatsPanel(open) {
  statsPanelOpen = open;
  const panel = document.getElementById('stats-panel');
  panel.hidden = !open;
  document.getElementById('stats-toggle').setAttribute('aria-expanded', String(open));
  if (open) {
    document.getElementById('version-panel').hidden = true;
    document.getElementById('version-toggle').setAttribute('aria-expanded', 'false');
    renderStats();
  }
}

async function loadVersionHistory() {
  if (versionHistoryLoaded || versionHistoryLoading) return;
  versionHistoryLoading = true;
  const status = document.getElementById('version-status');
  const list = document.getElementById('version-list');
  status.classList.remove('is-error');
  status.textContent = 'Commits laden...';
  list.replaceChildren();

  const commits = [];
  let page = 1;
  try {
    while (true) {
      const response = await fetch(
        `https://api.github.com/repos/Ibrahim54245/Interactieve-Grafiek/commits?per_page=100&page=${page}`,
        { headers: { Accept: 'application/vnd.github+json' } }
      );
      if (!response.ok) {
        if (response.status === 403) throw new Error('GitHub heeft het aantal verzoeken tijdelijk beperkt. Probeer het later opnieuw.');
        if (response.status === 404) throw new Error('De GitHub-repository met versiegeschiedenis is niet gevonden.');
        throw new Error(`GitHub gaf een foutmelding (HTTP ${response.status}).`);
      }

      const pageCommits = await response.json();
      if (!Array.isArray(pageCommits) || pageCommits.some(commit =>
        !/^[a-f0-9]{40}$/i.test(commit?.sha || '') ||
        typeof commit?.commit?.message !== 'string' ||
        typeof commit?.commit?.committer?.date !== 'string'
      )) {
        throw new Error('GitHub stuurde versiegegevens in een ongeldig formaat.');
      }
      commits.push(...pageCommits);
      if (pageCommits.length < 100) break;
      page++;
    }

    commits.forEach(commit => {
      const item = document.createElement('li');
      item.className = 'version-item';

      const title = document.createElement('span');
      title.className = 'version-item-title';
      title.textContent = commit.commit.message.split(/\r?\n/, 1)[0] || 'Commit zonder omschrijving';

      const date = new Date(commit.commit.committer.date);
      if (Number.isNaN(date.getTime())) throw new Error('GitHub stuurde een ongeldige commitdatum.');
      const metadata = document.createElement('span');
      metadata.className = 'version-item-meta';
      metadata.textContent = `${commit.sha.slice(0, 7)} · ${date.toLocaleString('nl-NL', {
        dateStyle: 'medium',
        timeStyle: 'short'
      })}`;

      const links = document.createElement('div');
      links.className = 'version-item-links';
      const filesLink = document.createElement('a');
      filesLink.href = `https://github.com/Ibrahim54245/Interactieve-Grafiek/tree/${commit.sha}`;
      filesLink.target = '_blank';
      filesLink.rel = 'noopener noreferrer';
      filesLink.textContent = 'Bestanden bekijken';
      const commitLink = document.createElement('a');
      commitLink.href = `https://github.com/Ibrahim54245/Interactieve-Grafiek/commit/${commit.sha}`;
      commitLink.target = '_blank';
      commitLink.rel = 'noopener noreferrer';
      commitLink.textContent = 'Commitdetails';
      links.append(filesLink, commitLink);
      item.append(title, metadata, links);
      list.appendChild(item);
    });

    status.textContent = `${commits.length} ${commits.length === 1 ? 'commit gevonden.' : 'commits gevonden.'}`;
    versionHistoryLoaded = true;
  } catch (error) {
    status.textContent = error instanceof TypeError
      ? 'De versiegeschiedenis kon niet worden geladen. Controleer je internetverbinding en probeer het opnieuw.'
      : error.message;
    status.classList.add('is-error');
  } finally {
    versionHistoryLoading = false;
  }
}

renderStats();
processInput.value = activeUser?.processName ?? '';
if (processInput.value) {
  processStatus.textContent = 'Proces opgeslagen.';
  processStatus.dataset.state = 'success';
}
processInput.addEventListener('input', () => {
  processStatus.textContent = 'Druk op Enter om het proces op te slaan.';
  delete processStatus.dataset.state;
});
processForm.addEventListener('submit', event => {
  event.preventDefault();
  const processName = processInput.value.trim();
  if (!processName) {
    processStatus.textContent = 'Vul eerst een proces in.';
    processStatus.dataset.state = 'error';
    processInput.focus();
    return;
  }
  if (!activeUser) {
    processStatus.textContent = 'Meld je aan om het proces op te slaan.';
    processStatus.dataset.state = 'error';
    return;
  }

  const previousProcessName = activeUser.processName;
  activeUser.processName = processName;
  if (!saveDemoUsers()) {
    activeUser.processName = previousProcessName;
    processInput.value = previousProcessName ?? '';
    processStatus.textContent = 'Opslaan is mislukt. Controleer of browseropslag beschikbaar is.';
    processStatus.dataset.state = 'error';
    return;
  }
  processStatus.textContent = 'Proces opgeslagen.';
  processStatus.dataset.state = 'success';
  if (!overviewPanel.hidden) renderOverview();
});

if (activeUser) {
  setInterval(commitPlayTime, 15000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      commitPlayTime();
      trackingSince = null;
    } else {
      trackingSince = Date.now();
    }
  });
  window.addEventListener('beforeunload', commitPlayTime);
  document.getElementById('stats-toggle').addEventListener('click', () => setStatsPanel(!statsPanelOpen));
  document.getElementById('stats-close').addEventListener('click', () => setStatsPanel(false));
  const versionToggle = document.getElementById('version-toggle');
  const versionPanel = document.getElementById('version-panel');
  const setVersionPanel = open => {
    if (open) setStatsPanel(false);
    versionPanel.hidden = !open;
    versionToggle.setAttribute('aria-expanded', String(open));
    if (open) {
      renderVersionRequests();
      const projectInput = document.getElementById('request-project');
      if (!projectInput.value) {
        projectInput.value = document.getElementById('process-name')?.value?.trim() || '';
      }
    }
    if (open && !versionHistoryLoaded) loadVersionHistory();
  };
  versionToggle.addEventListener('click', () => setVersionPanel(versionPanel.hidden));
  document.getElementById('version-close').addEventListener('click', () => setVersionPanel(false));
  document.getElementById('client-version-close').addEventListener('click', () => {
    document.getElementById('client-version-view').hidden = true;
  });
  document.getElementById('version-request-form').addEventListener('submit', event => {
    event.preventDefault();
    const status = document.getElementById('version-request-status');
    if (saveVersionRequest(event.currentTarget)) {
      status.textContent = 'Opdracht en versie opgeslagen.';
      event.currentTarget.reset();
      renderVersionRequests();
    } else {
      status.textContent = 'Opslaan mislukt. Controleer of browseropslag beschikbaar is.';
    }
  });
  document.getElementById('logout-button').addEventListener('click', () => {
    commitPlayTime();
    try {
      localStorage.removeItem(rememberedAccountKey);
      window.location.reload();
    } catch (error) {
      showAccountMessage('Uitloggen is niet gelukt. Browseropslag is niet beschikbaar.');
    }
  });
} else {
  document.getElementById('account-bar').hidden = true;
}

const exportPdfButton = document.getElementById('export-pdf');
const exportStatus = document.getElementById('export-status');
const svgStyleProperties = [
  'fill', 'fill-opacity', 'fill-rule', 'stroke', 'stroke-width', 'stroke-opacity',
  'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'visibility',
  'display', 'font-family', 'font-size', 'font-style', 'font-weight', 'text-anchor',
  'dominant-baseline', 'letter-spacing', 'word-spacing', 'filter', 'paint-order',
  'shape-rendering', 'text-rendering'
];

async function createGraphImageBlob() {
  const sourceSvg = document.getElementById('graph');
  const exportSvg = sourceSvg.cloneNode(true);
  exportSvg.setAttribute('xmlns', ns);
  exportSvg.setAttribute('width', '1600');
  exportSvg.setAttribute('height', '1600');

  const sourceElements = [sourceSvg, ...sourceSvg.querySelectorAll('*')];
  const exportElements = [exportSvg, ...exportSvg.querySelectorAll('*')];
  sourceElements.forEach((element, index) => {
    const computedStyle = window.getComputedStyle(element);
    const inlineStyle = svgStyleProperties
      .map(property => `${property}:${computedStyle.getPropertyValue(property)}`)
      .join(';');
    exportElements[index].setAttribute('style', inlineStyle);
  });
  exportSvg.querySelectorAll('.ghost-marker').forEach(marker => marker.remove());
  exportSvg.querySelectorAll('.marker.dragging').forEach(marker => marker.classList.remove('dragging'));

  const svgBlob = new Blob(
    [new XMLSerializer().serializeToString(exportSvg)],
    { type: 'image/svg+xml;charset=utf-8' }
  );
  const svgUrl = URL.createObjectURL(svgBlob);
  const svgImage = new Image();
  try {
    await new Promise((resolve, reject) => {
      svgImage.onload = resolve;
      svgImage.onerror = () => reject(new Error('The graph could not be rendered.'));
      svgImage.src = svgUrl;
    });
  } finally {
    URL.revokeObjectURL(svgUrl);
  }

  const canvas = document.createElement('canvas');
  canvas.width = 2400;
  canvas.height = 1697;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas rendering is unavailable.');

  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#092b3a';
  context.font = '700 52px "Segoe UI", Arial, sans-serif';
  context.fillText('Veilige en integere leer- en werkomgeving', 80, 92);
  context.fillStyle = '#64748b';
  context.font = '400 28px "Segoe UI", Arial, sans-serif';
  context.fillText('Mijn interactieve grafiek', 80, 142);
  context.drawImage(svgImage, 100, 180, 1450, 1450);

  const panelX = 1600;
  const panelY = 180;
  const panelWidth = 720;
  const panelHeight = 1450;
  context.fillStyle = '#f8fafc';
  context.strokeStyle = '#dce4ec';
  context.lineWidth = 3;
  context.fillRect(panelX, panelY, panelWidth, panelHeight);
  context.strokeRect(panelX, panelY, panelWidth, panelHeight);
  context.fillStyle = '#64748b';
  context.font = '800 30px "Segoe UI", Arial, sans-serif';
  context.fillText('OVERZICHT', panelX + 40, panelY + 54);
  context.fillStyle = '#64748b';
  context.font = '700 22px "Segoe UI", Arial, sans-serif';
  context.fillText('Proces', panelX + 40, panelY + 102);

  const processName = activeUser?.processName || 'Niet ingevuld';
  const processLines = [];
  context.font = '600 25px "Segoe UI", Arial, sans-serif';
  processName.split(/\s+/).forEach(word => {
    const currentLine = processLines[processLines.length - 1] || '';
    const nextLine = currentLine ? `${currentLine} ${word}` : word;
    if (currentLine && context.measureText(nextLine).width > panelWidth - 80) {
      processLines.push(word);
    } else if (processLines.length) {
      processLines[processLines.length - 1] = nextLine;
    } else {
      processLines.push(nextLine);
    }
  });
  processLines.slice(0, 3).forEach((line, index) => {
    context.fillStyle = '#092b3a';
    context.fillText(line, panelX + 40, panelY + 140 + index * 30, panelWidth - 80);
  });
  const completed = getOverviewRows().every(row => row.color !== null);
  context.fillStyle = completed ? '#147d52' : '#a20c13';
  context.font = '700 21px "Segoe UI", Arial, sans-serif';
  context.fillText(
    completed ? 'Alle velden ingevuld' : 'Niet alles ingevuld',
    panelX + 40,
    panelY + 245
  );

  context.strokeStyle = '#dce4ec';
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(panelX + 32, panelY + 275);
  context.lineTo(panelX + panelWidth - 32, panelY + 275);
  context.stroke();
  context.fillStyle = '#64748b';
  context.font = '800 30px "Segoe UI", Arial, sans-serif';
  context.fillText('VELDEN', panelX + 40, panelY + 320);

  const overviewRows = getOverviewRows();
  overviewRows.forEach((row, index) => {
    const rowY = panelY + 365 + index * 70;
    context.fillStyle = '#092b3a';
    context.font = '700 21px "Segoe UI", Arial, sans-serif';
    context.fillText(`${row.topic.n}. ${getTopicTitle(row.topic)}`, panelX + 40, rowY, panelWidth - 80);
    context.beginPath();
    context.arc(panelX + 48, rowY + 24, 9, 0, Math.PI * 2);
    context.fillStyle = row.color
      ? { red: '#cf1016', orange: '#eab308', green: '#22b982' }[row.color]
      : '#cbd5e1';
    context.fill();
    context.fillStyle = '#52636a';
    context.font = '600 18px "Segoe UI", Arial, sans-serif';
    const pdfAnswer = row.roleImportance
      ? `${row.label} - ${row.roleImportance}`
      : row.label;
    context.fillText(pdfAnswer, panelX + 68, rowY + 30, panelWidth - 108);
    if (index < overviewRows.length - 1) {
      context.strokeStyle = '#e2e8f0';
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(panelX + 36, rowY + 47);
      context.lineTo(panelX + panelWidth - 36, rowY + 47);
      context.stroke();
    }
  });

  context.strokeStyle = '#dce4ec';
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(panelX + 32, panelY + 1145);
  context.lineTo(panelX + panelWidth - 32, panelY + 1145);
  context.stroke();
  context.fillStyle = '#64748b';
  context.font = '800 27px "Segoe UI", Arial, sans-serif';
  context.fillText('GEVOLGIMPACT', panelX + 40, panelY + 1190);
  const legendItems = [
    { color: '#22b982', label: 'Nauwelijks of geen gevolg' },
    { color: '#eab308', label: 'Gemiddeld gevolg' },
    { color: '#cf1016', label: 'Groot gevolg' }
  ];
  context.font = '600 23px "Segoe UI", Arial, sans-serif';
  legendItems.forEach((item, index) => {
    const y = panelY + 1230 + index * 52;
    context.beginPath();
    context.arc(panelX + 54, y, 13, 0, Math.PI * 2);
    context.fillStyle = item.color;
    context.fill();
    context.lineWidth = 4;
    context.strokeStyle = '#fff';
    context.stroke();
    context.fillStyle = '#092b3a';
    context.fillText(item.label, panelX + 88, y + 8);
  });

  const imageBlob = await new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error('The graph image could not be created.'));
    }, 'image/jpeg', 0.96);
  });
  return new Uint8Array(await imageBlob.arrayBuffer());
}

function createPdfBlob(imageBytes, imageWidth, imageHeight) {
  const encoder = new TextEncoder();
  const chunks = [];
  let byteLength = 0;
  const appendBytes = bytes => {
    chunks.push(bytes);
    byteLength += bytes.length;
  };
  const appendText = text => appendBytes(encoder.encode(text));
  const offsets = [0];
  appendText('%PDF-1.4\n');

  const addObject = (number, parts) => {
    offsets[number] = byteLength;
    appendText(`${number} 0 obj\n`);
    parts.forEach(part => typeof part === 'string' ? appendText(part) : appendBytes(part));
    appendText('\nendobj\n');
  };

  const pageWidth = 842;
  const pageHeight = 595;
  const content = `q\n${pageWidth} 0 0 ${pageHeight} 0 0 cm\n/Graph Do\nQ`;
  const contentBytes = encoder.encode(content);

  addObject(1, ['<< /Type /Catalog /Pages 2 0 R >>']);
  addObject(2, ['<< /Type /Pages /Kids [3 0 R] /Count 1 >>']);
  addObject(3, [
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] `,
    '/Resources << /XObject << /Graph 4 0 R >> >> /Contents 5 0 R >>'
  ]);
  addObject(4, [
    `<< /Type /XObject /Subtype /Image /Width ${imageWidth} /Height ${imageHeight} `,
    `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imageBytes.length} >>\nstream\n`,
    imageBytes,
    '\nendstream'
  ]);
  addObject(5, [
    `<< /Length ${contentBytes.length} >>\nstream\n`,
    contentBytes,
    '\nendstream'
  ]);

  const xrefOffset = byteLength;
  appendText(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
  for (let index = 1; index < offsets.length; index++) {
    appendText(`${String(offsets[index]).padStart(10, '0')} 00000 n \n`);
  }
  appendText(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);
  return new Blob(chunks, { type: 'application/pdf' });
}

exportPdfButton.addEventListener('click', async () => {
  exportPdfButton.disabled = true;
  exportStatus.classList.remove('is-error');
  exportStatus.textContent = 'PDF maken...';
  try {
    const imageBytes = await createGraphImageBlob();
    const pdfBlob = createPdfBlob(imageBytes, 2400, 1697);
    const downloadUrl = URL.createObjectURL(pdfBlob);
    const downloadLink = document.createElement('a');
    downloadLink.href = downloadUrl;
    downloadLink.download = 'mijn-interactieve-grafiek.pdf';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    exportStatus.textContent = 'PDF-download gestart.';
  } catch (error) {
    console.error('PDF export failed:', error);
    exportStatus.classList.add('is-error');
    exportStatus.textContent = 'PDF exporteren is mislukt. Probeer het opnieuw.';
  } finally {
    exportPdfButton.disabled = false;
  }
});

const consequenceNames = {
  red: 'Groot gevolg',
  orange: 'Gemiddeld gevolg',
  green: 'Nauwelijks of geen gevolg'
};
const consequenceColorNames = { red: 'rode', orange: 'gele', green: 'groene' };

const consequenceTooltip = document.getElementById('consequence-tooltip');

function showTooltip(event, title, detail) {
  consequenceTooltip.innerHTML = `<strong>${title}</strong><span>${detail}</span>`;
  consequenceTooltip.setAttribute('aria-hidden', 'false');
  consequenceTooltip.classList.add('is-visible');

  const offset = 14;
  let left = event.clientX + offset;
  let top = event.clientY + offset;
  const rect = consequenceTooltip.getBoundingClientRect();
  if (left + rect.width > window.innerWidth - 10) left = event.clientX - rect.width - offset;
  if (top + rect.height > window.innerHeight - 10) top = event.clientY - rect.height - offset;
  consequenceTooltip.style.left = `${Math.max(10, left)}px`;
  consequenceTooltip.style.top = `${Math.max(10, top)}px`;
}

function hideTooltip() {
  consequenceTooltip.classList.remove('is-visible');
  consequenceTooltip.setAttribute('aria-hidden', 'true');
}

function normalizeFieldAngle(angle) {
  return (angle % 360 + 360) % 360;
}

function getBoundaryAngleAtPosition(position) {
  const dx = position.x - cx;
  const dy = position.y - cy;
  for (const topic of topics) {
    const radians = topic.a * Math.PI / 180;
    const distance = Math.abs(dx * Math.sin(radians) - dy * Math.cos(radians));
    const alongLine = dx * Math.cos(radians) + dy * Math.sin(radians);
    if (distance <= 18 && alongLine >= 112 && alongLine <= outer) {
      return normalizeFieldAngle(topic.a);
    }
  }
  return null;
}

function getDropTarget(position) {
  const x = Number(position.x);
  const y = Number(position.y);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return { topicIndex: null, boundaryAngle: null };
  const dx = x - cx;
  const dy = y - cy;
  const radius = Math.hypot(dx, dy);
  if (radius < 112 || radius > outer) return { topicIndex: null, boundaryAngle: null };

  const boundaryAngle = getBoundaryAngleAtPosition({ x, y });
  if (boundaryAngle !== null) return { topicIndex: null, boundaryAngle };

  let angle = Math.atan2(dy, dx) * 180 / Math.PI;
  if (angle < -90) angle += 360;
  const topicIndex = topics.findIndex(topic => angle >= topic.a && angle < topic.b);
  return topicIndex < 0 ? { topicIndex: null, boundaryAngle: null } : { topicIndex, boundaryAngle: null };
}

function hasMarkerInTopic(topicIndex, excludedMarker = null) {
  return markerElements.some(marker => {
    if (marker === excludedMarker) return false;
    return getDropTarget({
      x: Number(marker.getAttribute('cx')),
      y: Number(marker.getAttribute('cy'))
    }).topicIndex === topicIndex;
  });
}

function getMarkerForTopic(topicIndex) {
  return markerElements.find(marker => {
    const position = {
      x: Number(marker.getAttribute('cx')),
      y: Number(marker.getAttribute('cy'))
    };
    return getDropTarget(position).topicIndex === topicIndex;
  }) ?? null;
}

function getRoleImportanceForMarker(marker) {
  const radius = Math.hypot(
    Number(marker.getAttribute('cx')) - cx,
    Number(marker.getAttribute('cy')) - cy
  );
  const band = roleBands.find(({ innerRadius, outerRadius }) =>
    radius >= innerRadius && radius <= outerRadius
  );
  if (!band) throw new Error('Marker does not belong to a role band.');
  return roleDefinitions[band.role].label;
}

function getOverviewRows() {
  return topics.map((topic, index) => {
    const marker = getMarkerForTopic(index);
    const color = marker?.dataset.color ?? null;
    const colorName = color ? consequenceColorNames[color] : null;
    return {
      topic,
      color,
      roleImportance: marker ? getRoleImportanceForMarker(marker) : null,
      label: color
        ? `${colorName[0].toUpperCase()}${colorName.slice(1)} (${consequenceNames[color]})`
        : 'Niet ingevuld'
    };
  });
}

function updateCompletionStatus() {
  const rows = getOverviewRows();
  const completedCount = rows.filter(row => row.color !== null).length;
  const complete = completedCount === topics.length;
  updateTopicAnswerStatus();
  completionStatus.textContent = complete ? 'Alle velden ingevuld' : 'Niet alles ingevuld';
  completionStatus.dataset.complete = String(complete);
  topicProgress.setAttribute('aria-valuenow', String(completedCount));
  topicProgress.setAttribute('aria-valuetext', `${completedCount} van ${topics.length} thema's ingevuld`);
  topicProgressFill.style.width = `${completedCount / topics.length * 100}%`;
  topicProgressLabel.textContent = complete
    ? 'Alles compleet - goed gedaan!'
    : completedCount === 0
      ? 'Begin met een thema'
      : `${completedCount} van ${topics.length} thema's ingevuld · nog ${topics.length - completedCount} te gaan`;
  if (previousCompletionCount !== null && previousCompletionCount < topics.length && complete) {
    celebrateCompletion();
  }
  previousCompletionCount = completedCount;
  overviewButton.hidden = !complete;
  if (!complete) {
    overviewPanel.hidden = true;
    overviewButton.setAttribute('aria-expanded', 'false');
  }
}

function celebrateCompletion() {
  const wheelArea = document.querySelector('.wheel-area');
  if (completionConfetti) completionConfetti.remove();
  const confetti = document.createElement('div');
  confetti.className = 'completion-confetti';
  confetti.setAttribute('aria-hidden', 'true');
  const colors = ['#cf1016', '#eab308', '#22b982', '#3b82f6', '#a855f7'];
  Array.from({ length: 28 }, () => {
    const piece = document.createElement('span');
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty('--drift', `${Math.round(Math.random() * 140 - 70)}px`);
    piece.style.animationDelay = `${Math.random() * 180}ms`;
    confetti.appendChild(piece);
  });
  wheelArea.appendChild(confetti);
  completionConfetti = confetti;
  window.setTimeout(() => {
    confetti.remove();
    if (completionConfetti === confetti) completionConfetti = null;
  }, 1400);
}

function renderOverview() {
  const rows = getOverviewRows();
  document.getElementById('overview-process').textContent =
    activeUser?.processName || 'Niet ingevuld';
  document.getElementById('overview-completion').textContent = completionStatus.textContent;
  document.getElementById('overview-answers').replaceChildren(...rows.map(row => {
    const item = document.createElement('li');
    item.className = 'overview-answer-row';
    const topic = document.createElement('span');
    topic.className = 'overview-topic';
    topic.textContent = getTopicTitle(row.topic);
    const answer = document.createElement('span');
    answer.className = 'overview-answer-color';
    const dot = document.createElement('span');
    dot.className = `overview-color-dot${row.color ? ` ${row.color}` : ''}`;
    dot.setAttribute('aria-hidden', 'true');
    answer.append(dot, document.createTextNode(row.label));
    item.append(topic, answer);
    return item;
  }));
  overviewPanel.hidden = false;
  overviewButton.setAttribute('aria-expanded', 'true');
}

overviewButton.addEventListener('click', renderOverview);
document.getElementById('overview-close').addEventListener('click', () => {
  overviewPanel.hidden = true;
  overviewButton.setAttribute('aria-expanded', 'false');
});

function svgPoint(event) {
  const point = svg.createSVGPoint();
  point.x = event.clientX;
  point.y = event.clientY;
  const screenPosition = point.matrixTransform(svg.getScreenCTM().inverse());
  return rotatePosition({ x: screenPosition.x, y: screenPosition.y }, -wheelRotation);
}

function getMarkerStorageKey() {
  return activeUser
    ? `${markerStorageKey}:${encodeURIComponent(activeUser.email)}`
    : markerStorageKey;
}

function saveMarkerPositions() {
  const positions = markerElements.map(marker => ({
    cx: marker.getAttribute('cx'),
    cy: marker.getAttribute('cy'),
    color: marker.dataset.color
  }));
  try {
    const savedPositions = markersCleared && positions.length === 0
      ? { cleared: true, markers: [] }
      : positions;
    localStorage.setItem(getMarkerStorageKey(), JSON.stringify(savedPositions));
  } catch (error) {
    showAccountMessage('Opslaan van de stippen is mislukt. Controleer of browseropslag beschikbaar is.');
  }
}

function getMarkerDetail(color, position) {
  const target = getDropTarget(position);
  const field = target.topicIndex === null ? 'onbekend' : getTopicTitle(topics[target.topicIndex]);
  const colorName = consequenceColorNames[color];
  return {
    title: `${colorName[0].toUpperCase()}${colorName.slice(1)} stip`,
    detail: `Deze ${colorName} stip ligt op het veld ${field}. ${consequenceNames[color]}.`
  };
}

function showMarkerTooltip(event, marker) {
  const detail = getMarkerDetail(marker.dataset.color, {
    x: Number(marker.getAttribute('cx')),
    y: Number(marker.getAttribute('cy'))
  });
  marker.setAttribute('aria-label', detail.detail);
  showTooltip(event, detail.title, detail.detail);
}

function createPlacedMarker(color, position, shouldSave = true) {
  const marker = document.createElementNS(ns, 'circle');
  marker.setAttribute('cx', position.x);
  marker.setAttribute('cy', position.y);
  marker.setAttribute('r', 18);
  marker.setAttribute('class', `marker ${color}`);
  marker.setAttribute('tabindex', '0');
  marker.dataset.color = color;

  let isDragging = false;
  let initialPosition = null;
  marker.addEventListener('pointerdown', event => {
    event.preventDefault();
    event.stopPropagation();
    isDragging = true;
    initialPosition = {
      x: Number(marker.getAttribute('cx')),
      y: Number(marker.getAttribute('cy'))
    };
    marker.classList.add('dragging');
    marker.setPointerCapture(event.pointerId);
  });
  marker.addEventListener('pointermove', event => {
    if (isDragging) {
      const current = svgPoint(event);
      marker.setAttribute('cx', current.x);
      marker.setAttribute('cy', current.y);
      showMarkerTooltip(event, marker);
      resetButton.classList.add('visible');
      return;
    }
    showMarkerTooltip(event, marker);
  });

  const finishDrag = event => {
    if (!isDragging) return;
    isDragging = false;
    marker.classList.remove('dragging');
    if (event && marker.hasPointerCapture(event.pointerId)) marker.releasePointerCapture(event.pointerId);
    const position = {
      x: Number(marker.getAttribute('cx')),
      y: Number(marker.getAttribute('cy'))
    };
    const target = getDropTarget(position);
    if (target.topicIndex !== null && hasMarkerInTopic(target.topicIndex, marker)) {
      marker.setAttribute('cx', initialPosition.x);
      marker.setAttribute('cy', initialPosition.y);
      marker.setAttribute('aria-label', getMarkerDetail(marker.dataset.color, initialPosition).detail);
      if (event.type === 'pointerup') {
        showTooltip(event, 'Dit veld heeft al een stip', 'Per veld kun je maar één stip plaatsen.');
      }
    } else if (shouldSave) {
      saveMarkerPositions();
    }
    updateCompletionStatus();
    initialPosition = null;
  };
  marker.addEventListener('pointerup', finishDrag);
  marker.addEventListener('pointercancel', finishDrag);
  marker.addEventListener('pointerenter', event => showMarkerTooltip(event, marker));
  marker.addEventListener('pointerleave', hideTooltip);
  marker.addEventListener('focus', () => {
    const rect = marker.getBoundingClientRect();
    showMarkerTooltip({
      clientX: rect.left + rect.width / 2,
      clientY: rect.top + rect.height / 2
    }, marker);
  });
  marker.addEventListener('blur', hideTooltip);
  marker.addEventListener('click', event => {
    event.stopPropagation();
    const target = getDropTarget({
      x: Number(marker.getAttribute('cx')),
      y: Number(marker.getAttribute('cy'))
    });
    if (target.topicIndex !== null) selectTopic(target.topicIndex);
    else showMarkerTooltip(event, marker);
  });

  markerGroup.appendChild(marker);
  markerElements.push(marker);
  if (shouldSave) updateCompletionStatus();
  if (shouldSave) {
    markersCleared = false;
    saveMarkerPositions();
    resetButton.classList.add('visible');
  }
  return marker;
}

function loadSavedMarkerPositions() {
  let savedPositions;
  try {
    const storedPositions = localStorage.getItem(getMarkerStorageKey());
    savedPositions = storedPositions === null ? null : JSON.parse(storedPositions);
  } catch (error) {
    showAccountMessage('Opgeslagen stippen konden niet worden gelezen.');
    return;
  }
  if (savedPositions?.cleared === true && Array.isArray(savedPositions.markers)) {
    markersCleared = true;
    return;
  }
  if (savedPositions === null) savedPositions = [];
  if (!Array.isArray(savedPositions)) {
    showAccountMessage('Opgeslagen stippen hebben een ongeldig formaat.');
    return;
  }
  const hasLegacyDefaultSet = savedPositions.length >= legacyDefaultMarkerData.length &&
    legacyDefaultMarkerData.every(([, , color], index) => savedPositions[index]?.color === color);
  const positionsToRestore = hasLegacyDefaultSet
    ? savedPositions.slice(legacyDefaultMarkerData.length)
    : savedPositions;
  let positionsChanged = positionsToRestore.length !== savedPositions.length;
  positionsToRestore.forEach(position => {
    const color = position?.color;
    const x = Number(position?.cx);
    const y = Number(position?.cy);
    if (!Object.hasOwn(consequenceNames, color) || !Number.isFinite(x) || !Number.isFinite(y)) return;
    const target = getDropTarget({ x, y });
    if (target.topicIndex !== null && hasMarkerInTopic(target.topicIndex)) {
      positionsChanged = true;
      return;
    }
    createPlacedMarker(color, { x, y }, false);
  });
  if (positionsChanged) saveMarkerPositions();
}

// Sleep een gevolgkleur naar het wiel om op die plek een stip toe te voegen.
document.querySelectorAll('.legend-source').forEach(source => {
  source.addEventListener('dragstart', event => event.preventDefault());
  source.addEventListener('pointerdown', event => {
    event.preventDefault();
    source._dragging = true;
    source.setPointerCapture(event.pointerId);
    const start = svgPoint(event);
    source._ghost = document.createElementNS(ns, 'circle');
    source._ghost.setAttribute('cx', start.x);
    source._ghost.setAttribute('cy', start.y);
    source._ghost.setAttribute('r', 18);
    source._ghost.setAttribute('class', `marker ${source.dataset.color} ghost-marker`);
    markerGroup.appendChild(source._ghost);
  });
  source.addEventListener('pointermove', event => {
    if (!source._dragging) return;
    const position = svgPoint(event);
    source._ghost.setAttribute('cx', position.x);
    source._ghost.setAttribute('cy', position.y);
  });
  const finishDrop = event => {
    if (!source._dragging) return;
    source._dragging = false;
    source._ghost.remove();
    const position = svgPoint(event);
    const target = getDropTarget(position);
    if (target.topicIndex !== null && hasMarkerInTopic(target.topicIndex)) {
      showTooltip(event, 'Dit veld heeft al een stip', 'Per veld kun je maar één stip plaatsen.');
      return;
    }
    if (target.topicIndex !== null || target.boundaryAngle !== null) {
      const marker = createPlacedMarker(source.dataset.color, position);
      recordMarkerPlacement(source.dataset.color, target.topicIndex);
      showMarkerTooltip(event, marker);
      return;
    }
    showTooltip(event, 'Kies een plek in de cirkel', 'Sleep de stip naar een onderwerpveld of naar een scheidslijn.');
  };
  source.addEventListener('pointerup', finishDrop);
  source.addEventListener('pointercancel', () => {
    if (source._ghost) source._ghost.remove();
    source._dragging = false;
  });
});

loadSavedMarkerPositions();
updateCompletionStatus();
resetButton.classList.toggle('visible', hasChoices());
resetButton.addEventListener('click', () => {
  if (activeUser && hasChoices()) activeUser.stats.resets++;
  topicConsequences.forEach(counts => {
    counts.red = 0;
    counts.orange = 0;
    counts.green = 0;
  });
  markerElements.splice(0).forEach(marker => marker.remove());
  markersCleared = true;
  saveMarkerPositions();
  updateCompletionStatus();
  if (activeUser) {
    activeUser.stats.topicConsequences = topicConsequences;
    saveDemoUsers();
    renderStats();
  }
  resetButton.classList.remove('visible');
});
window.addEventListener('beforeunload', saveMarkerPositions);

// Verberg het laadscherm automatisch zodra de laadanimatie is afgerond.
const startScreen = document.getElementById('start-screen');

function leaveStartScreen() {
  if (!document.body.contains(startScreen)) return;
  startScreen.classList.add('is-hidden');
  document.querySelector('.shell').setAttribute('aria-live', 'polite');
  setTimeout(() => startScreen.remove(), 450);
}

setTimeout(leaveStartScreen, 2900);

startScreen.addEventListener('transitionend', event => {
  if (event.propertyName === 'opacity' && startScreen.classList.contains('is-hidden')) {
    startScreen.remove();
  }
});

const topicFocus = document.getElementById('topic-focus');
document.getElementById('close-topic').addEventListener('click', () => {
  topicFocus.classList.remove('is-open');
  topicFocus.setAttribute('aria-hidden', 'true');
  document.querySelectorAll('.sector.active').forEach(sector => sector.classList.remove('active'));
});
