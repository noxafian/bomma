/**
 * Centralized housewarming event data & schema defaults (English + Telugu).
 * Live updates saved from /admin in Firestore override these defaults automatically.
 */
export const INVITATION_DATA = {
  effects: {
    rosePetalsEnabled: true,
    languageSelectionEnabled: true,
    defaultLanguage: 'en',
  },

  openingGreeting: {
    enabled: true,
    mantra: '॥ श्री गणेशाय नमः ॥',
    eyebrow: 'You Are Invited',
    title: 'Gruhapravesam',
    hostName: 'Bommana Boina Vaari Kutumbham',
    dateText: '20 December 2026',
    timeSubtext: 'Sunday · 3:36 AM',
  },

  hero: {
    mantra: '॥ श्री गणेशाय नमः ॥',
    eyebrow: 'With Warm Hearts & Blessings',
    hostName: 'Bommana Boina Vaari Kutumbham',
    inviteLine: 'Invites you to',
    eventTitle: 'Housewarming',
    ceremonyTag: 'Ceremony',
    quickSummary: '20 December 2026  ·  3:36 AM',
  },

  homeShowcase: {
    enabled: true,
    eyebrow: 'Our New Home',
    badge: 'Bommana Boina Vaari Family Residence',
    caption: 'A new sanctuary of warmth, peace, and cherished memories.',
    placeholderTitle: 'House Photo Space',
    placeholderHint: 'Ready for your home photograph',
    src: '/home.jpg',
  },

  familyBlessing: {
    enabled: true,
    quote: 'A new door, a new beginning, and a home filled with love & blessings.',
    subMessage:
      'Your gracious presence and warm wishes will make our Gruhapravesam celebration truly memorable.',
    videoBadge: 'Bommana Boina Vaari Kutumbham',
    videoLabel: 'Family Invite Video',
    videoOverlayTitle: 'With Love from Our Family',
    videoOverlaySub: 'Tap to watch our invitation message',
    placeholderTitle: 'Family Video / Photo Space',
    placeholderHint: 'Ready for your family video or portrait photo',
    videoSrc: '/family-invite-video.mp4',
    posterSrc: '',
  },

  theDay: {
    eyebrow: 'The Day',
    cards: [
      {
        id: 'date',
        icon: 'calendar',
        label: 'Date',
        value: '20 December',
        subtext: '2026 · Sunday',
      },
      {
        id: 'time',
        icon: 'clock',
        label: 'Time',
        value: '3:36 AM',
        subtext: 'Sunday Early Morning',
      },
      {
        id: 'moments',
        icon: 'gallery',
        label: 'Event Moments',
        value: 'Event Moments & Photos',
        subtext: 'Coming Soon',
      },
    ],
    momentsCard: {
      mode: 'coming_soon', // 'hidden' | 'coming_soon' | 'link'
      label: 'Event Moments',
      title: 'Event Moments & Photos',
      comingSoonSubtext: 'Coming Soon',
      linkSubtext: 'Tap to View Album ↗',
      googlePhotosUrl: '',
    },
    lunchNote: 'Followed by lunch at 12:20 PM',
    watchLive: {
      mode: 'disabled', // 'hidden' | 'disabled' | 'enabled'
      label: 'Watch Live',
      youtubeUrl: '',
    },
    calendarEvent: {
      title: 'Bomma Family Housewarming',
      description:
        'Bomma family invites you to our Housewarming Ceremony on Sunday, 20 December 2026 at 3:36 AM (Margashira Shuddha Ekadashi, Ashwini Nakshatram), followed by lunch at 12:20 PM.',
      location: 'GGM4+7HX Secunderabad, Telangana',
      startCompact: '20261220T033600',
      endCompact: '20261220T143000',
      startIso: '2026-12-20T03:36:00',
      endIso: '2026-12-20T14:30:00',
    },
  },

  location: {
    enabled: true,
    eyebrow: 'Find Our Home',
    title: 'Location',
    subtitle: 'We would love to welcome you.',
    addressLines: ['GGM4+7HX', 'Secunderabad, Telangana'],
    copyText: 'GGM4+7HX Secunderabad, Telangana',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3640.9876615734534!2d78.50391767516827!3d17.533245083379096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDMxJzU5LjciTiA3OMKwMzAnMjMuNCJF!5e1!3m2!1sen!2sin!4v1796886069123!5m2!1sen!2sin',
    mapQuery: '17.53325,78.5065',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=17.53325,78.5065',
    note: 'Tap Get Directions for navigation',
  },

  closing: {
    eyebrow: 'We Look Forward To',
    heading: 'celebrating with you',
    message: 'Thank you for being a part of our new beginning.',
    dateLabel: '20 DECEMBER 2026',
  },

  telugu: {
    hero: {
      eyebrow: 'శుభ ఆహ్వానం & ఆశీస్సులతో',
      hostName: 'బొమ్మన బోయిన వారి కుటుంబం',
      inviteLine: 'మీకు ఆహ్వానం పలుకుచున్నది',
      eventTitle: 'గృహప్రవేశం',
      ceremonyTag: 'శుభ వేడుక',
      quickSummary: '20 డిసెంబర్ 2026  ·  తె.జా. 3:36 గం॥',
    },
    homeShowcase: {
      eyebrow: 'మా నూతన గృహం',
      badge: 'బొమ్మన బోయిన వారి నూతన నివాసం',
      caption: 'ప్రేమ, శాంతి మరియు మధుర జ్ఞాపకాలతో నిండిన మా కొత్త ఇల్లు.',
      placeholderTitle: 'నూతన గృహ చిత్రం',
      placeholderHint: 'మా కొత్త ఇంటి ఫోటో త్వరలో చేర్చబడుతుంది',
    },
    familyBlessing: {
      quote: 'కొత్త ద్వారం, కొత్త ఆరంభం — ప్రేమ మరియు ఆశీస్సులతో నిండిన గృహం.',
      subMessage:
        'మా గృహప్రవేశ శుభకార్యానికి మీ ఆగమనం, ఆశీస్సులు మాకు ఎంతో ఆనందాన్ని ఇస్తాయి.',
      videoBadge: 'బొమ్మన బోయిన వారి కుటుంబం',
      videoLabel: 'కుటుంబ ఆహ్వాన వీడియో',
      videoOverlayTitle: 'మా కుటుంబం నుండి ప్రేమపూర్వక ఆహ్వానం',
      videoOverlaySub: 'మా ఆహ్వాన సందేశాన్ని చూడండి',
      placeholderTitle: 'కుటుంబ వీడియో / ఫోటో స్థలం',
      placeholderHint: 'కుటుంబ వీడియో లేదా ఫోటో త్వరలో చేర్చబడుతుంది',
      readySoonLabel: 'మీడియా త్వరలో',
      sendBlessingsLabel: 'ఆశీస్సులు పంపండి',
      blessingsSentLabel: 'ఆశీస్సులు పంపారు',
      playLabel: 'ప్లే',
      pauseLabel: 'పాజ్',
      soundOnLabel: 'సౌండ్: ఆన్',
      unmuteLabel: 'సౌండ్: ఆఫ్',
    },
    theDay: {
      eyebrow: 'శుభ దినం',
      dateLabel: 'తేదీ',
      dateValue: '20 డిసెంబర్',
      dateSubtext: '2026 · ఆదివారం',
      timeLabel: 'ముహూర్తం',
      timeValue: 'తె.జా. 3:36',
      timeSubtext: 'ఆదివారం తెల్లవారుజామున',
      momentsLabel: 'వేడుక క్షణాలు',
      momentsTitle: 'వేడుక ఫోటోలు & క్షణాలు',
      momentsComingSoon: 'త్వరలో వస్తున్నాయి',
      momentsLinkSubtext: 'ఆల్బమ్ చూడండి ↗',
      lunchNote: 'మధ్యాహ్నం 12:20 గం॥లకు శుభ భోజనం',
      watchLiveLabel: 'లైవ్ చూడండి',
      addToCalendarLabel: 'క్యాలెండర్‌లో చేర్చండి',
      appleSavedLabel: 'ఆహ్వానం డౌన్‌లోడ్ అయింది',
      calendarTitle: 'బొమ్మన బోయిన వారి కుటుంబం గృహప్రవేశం',
    },
    location: {
      eyebrow: 'మా ఇంటికి రండి',
      title: 'చిరునామా',
      subtitle: 'మిమ్మల్ని ఆహ్వానించడానికి ఎంతో సంతోషిస్తున్నాము.',
      addressLabel: 'చిరునామా',
      addressLines: ['GGM4+7HX', 'సికింద్రాబాద్, తెలంగాణ'],
      directionsLabel: 'దారి చూడండి',
      note: 'దిశల కోసం నొక్కండి',
    },
    closing: {
      eyebrow: 'మీ రాక కోసం ఎదురుచూస్తూ',
      heading: 'మీతో కలిసి వేడుక జరుపుకోవాలని',
      message: 'మా కొత్త ఆరంభంలో భాగమైనందుకు ధన్యవాదాలు.',
      dateLabel: '20 డిసెంబర్ 2026',
    },
  },
};

/**
 * Safely merges partial Firestore configuration over local defaults so
 * missing keys or newly added fields never break rendering.
 */
export function mergeInvitationData(remote = {}) {
  const safeRemote = remote && typeof remote === 'object' ? remote : {};
  const remoteTheDay = safeRemote.theDay || {};
  const remoteCards = Array.isArray(remoteTheDay.cards) ? remoteTheDay.cards : null;

  const mergedCards = INVITATION_DATA.theDay.cards.map((defaultCard, idx) => {
    const match =
      remoteCards?.find((c) => c.id === defaultCard.id) || remoteCards?.[idx] || {};
    return { ...defaultCard, ...match };
  });

  return {
    effects: { ...INVITATION_DATA.effects, ...(safeRemote.effects || {}) },
    openingGreeting: { ...INVITATION_DATA.openingGreeting, ...(safeRemote.openingGreeting || {}) },
    hero: { ...INVITATION_DATA.hero, ...(safeRemote.hero || {}) },
    homeShowcase: {
      ...INVITATION_DATA.homeShowcase,
      ...(safeRemote.homeShowcase || {}),
      src: safeRemote.homeShowcase?.src || INVITATION_DATA.homeShowcase.src,
    },
    familyBlessing: {
      ...INVITATION_DATA.familyBlessing,
      ...(safeRemote.familyBlessing || {}),
      videoSrc:
        !safeRemote.familyBlessing?.videoSrc ||
        safeRemote.familyBlessing?.videoSrc === '/family-portrait.jpg'
          ? INVITATION_DATA.familyBlessing.videoSrc
          : safeRemote.familyBlessing.videoSrc,
    },
    theDay: {
      ...INVITATION_DATA.theDay,
      ...remoteTheDay,
      cards: mergedCards,
      momentsCard: {
        ...INVITATION_DATA.theDay.momentsCard,
        ...(remoteTheDay.momentsCard || {}),
      },
      watchLive: {
        ...INVITATION_DATA.theDay.watchLive,
        ...(remoteTheDay.watchLive || {}),
      },
      calendarEvent: {
        ...INVITATION_DATA.theDay.calendarEvent,
        ...(remoteTheDay.calendarEvent || {}),
      },
    },
    location: {
      ...INVITATION_DATA.location,
      ...(safeRemote.location || {}),
      addressLines: Array.isArray(safeRemote.location?.addressLines)
        ? safeRemote.location.addressLines
        : INVITATION_DATA.location.addressLines,
    },
    closing: { ...INVITATION_DATA.closing, ...(safeRemote.closing || {}) },
    telugu: {
      hero: { ...INVITATION_DATA.telugu.hero, ...(safeRemote.telugu?.hero || {}) },
      homeShowcase: {
        ...INVITATION_DATA.telugu.homeShowcase,
        ...(safeRemote.telugu?.homeShowcase || {}),
      },
      familyBlessing: {
        ...INVITATION_DATA.telugu.familyBlessing,
        ...(safeRemote.telugu?.familyBlessing || {}),
      },
      theDay: { ...INVITATION_DATA.telugu.theDay, ...(safeRemote.telugu?.theDay || {}) },
      location: { ...INVITATION_DATA.telugu.location, ...(safeRemote.telugu?.location || {}) },
      closing: { ...INVITATION_DATA.telugu.closing, ...(safeRemote.telugu?.closing || {}) },
    },
  };
}

function pickLoc(liveEn, defEn, liveTe, defTe) {
  if (liveTe && liveTe !== defTe) return liveTe;
  if (
    liveEn !== undefined &&
    String(liveEn).trim().toLowerCase() !== String(defEn ?? '').trim().toLowerCase()
  ) {
    return liveEn;
  }
  return liveTe || liveEn;
}

/**
 * Resolves a localized view of INVITATION_DATA for the active language ('en' | 'te'),
 * preserving any admin-customized English texts, names, dates, or times in Telugu mode
 * when no separate Telugu override was entered.
 */
export function getLocalizedInvitation(data, lang = 'en') {
  if (lang !== 'te') return data;
  const te = data.telugu || INVITATION_DATA.telugu;
  const def = INVITATION_DATA;
  const defTe = INVITATION_DATA.telugu;
  const defDate = def.theDay.cards.find((c) => c.id === 'date') || {};
  const defTime = def.theDay.cards.find((c) => c.id === 'time') || {};

  return {
    ...data,
    hero: {
      ...data.hero,
      eyebrow: pickLoc(data.hero.eyebrow, def.hero.eyebrow, te.hero.eyebrow, defTe.hero.eyebrow),
      hostName: pickLoc(data.hero.hostName, def.hero.hostName, te.hero.hostName, defTe.hero.hostName),
      inviteLine: pickLoc(data.hero.inviteLine, def.hero.inviteLine, te.hero.inviteLine, defTe.hero.inviteLine),
      eventTitle: pickLoc(data.hero.eventTitle, def.hero.eventTitle, te.hero.eventTitle, defTe.hero.eventTitle),
      ceremonyTag: pickLoc(data.hero.ceremonyTag, def.hero.ceremonyTag, te.hero.ceremonyTag, defTe.hero.ceremonyTag),
      quickSummary: pickLoc(data.hero.quickSummary, def.hero.quickSummary, te.hero.quickSummary, defTe.hero.quickSummary),
    },
    homeShowcase: {
      ...data.homeShowcase,
      eyebrow: pickLoc(data.homeShowcase.eyebrow, def.homeShowcase.eyebrow, te.homeShowcase.eyebrow, defTe.homeShowcase.eyebrow),
      badge: pickLoc(data.homeShowcase.badge, def.homeShowcase.badge, te.homeShowcase.badge, defTe.homeShowcase.badge),
      caption: pickLoc(data.homeShowcase.caption, def.homeShowcase.caption, te.homeShowcase.caption, defTe.homeShowcase.caption),
      placeholderTitle: te.homeShowcase.placeholderTitle,
      placeholderHint: te.homeShowcase.placeholderHint,
    },
    familyBlessing: {
      ...data.familyBlessing,
      quote: pickLoc(data.familyBlessing.quote, def.familyBlessing.quote, te.familyBlessing.quote, defTe.familyBlessing.quote),
      subMessage: pickLoc(data.familyBlessing.subMessage, def.familyBlessing.subMessage, te.familyBlessing.subMessage, defTe.familyBlessing.subMessage),
      videoBadge: pickLoc(data.familyBlessing.videoBadge, def.familyBlessing.videoBadge, te.familyBlessing.videoBadge, defTe.familyBlessing.videoBadge),
      videoLabel: pickLoc(data.familyBlessing.videoLabel, def.familyBlessing.videoLabel, te.familyBlessing.videoLabel, defTe.familyBlessing.videoLabel),
      videoOverlayTitle: pickLoc(data.familyBlessing.videoOverlayTitle, def.familyBlessing.videoOverlayTitle, te.familyBlessing.videoOverlayTitle, defTe.familyBlessing.videoOverlayTitle),
      videoOverlaySub: pickLoc(data.familyBlessing.videoOverlaySub, def.familyBlessing.videoOverlaySub, te.familyBlessing.videoOverlaySub, defTe.familyBlessing.videoOverlaySub),
      readySoonLabel: te.familyBlessing.readySoonLabel,
      sendBlessingsLabel: te.familyBlessing.sendBlessingsLabel,
      blessingsSentLabel: te.familyBlessing.blessingsSentLabel,
      playLabel: te.familyBlessing.playLabel,
      pauseLabel: te.familyBlessing.pauseLabel,
      soundOnLabel: te.familyBlessing.soundOnLabel,
      unmuteLabel: te.familyBlessing.unmuteLabel,
    },
    theDay: {
      ...data.theDay,
      eyebrow: te.theDay.eyebrow,
      lunchNote: pickLoc(data.theDay.lunchNote, def.theDay.lunchNote, te.theDay.lunchNote, defTe.theDay.lunchNote),
      cards: data.theDay.cards.map((card) => {
        if (card.id === 'date') {
          return {
            ...card,
            label: te.theDay.dateLabel,
            value: pickLoc(card.value, defDate.value, te.theDay.dateValue, defTe.theDay.dateValue),
            subtext: pickLoc(card.subtext, defDate.subtext, te.theDay.dateSubtext, defTe.theDay.dateSubtext),
          };
        }
        if (card.id === 'time') {
          return {
            ...card,
            label: te.theDay.timeLabel,
            value: pickLoc(card.value, defTime.value, te.theDay.timeValue, defTe.theDay.timeValue),
            subtext: pickLoc(card.subtext, defTime.subtext, te.theDay.timeSubtext, defTe.theDay.timeSubtext),
          };
        }
        return card;
      }),
      momentsCard: {
        ...data.theDay.momentsCard,
        label: te.theDay.momentsLabel,
        title: pickLoc(data.theDay.momentsCard?.title, def.theDay.momentsCard.title, te.theDay.momentsTitle, defTe.theDay.momentsTitle),
        comingSoonSubtext: pickLoc(data.theDay.momentsCard?.comingSoonSubtext, def.theDay.momentsCard.comingSoonSubtext, te.theDay.momentsComingSoon, defTe.theDay.momentsComingSoon),
        linkSubtext: te.theDay.momentsLinkSubtext,
      },
      uiLabels: {
        watchLive: pickLoc(data.theDay.watchLive?.label, def.theDay.watchLive.label, te.theDay.watchLiveLabel, defTe.theDay.watchLiveLabel),
        addToCalendar: te.theDay.addToCalendarLabel,
        appleSaved: te.theDay.appleSavedLabel,
      },
      calendarEvent: {
        ...data.theDay.calendarEvent,
        title: pickLoc(data.theDay.calendarEvent?.title, def.theDay.calendarEvent.title, te.theDay.calendarTitle, defTe.theDay.calendarTitle),
      },
    },
    location: {
      ...data.location,
      eyebrow: te.location.eyebrow,
      title: te.location.title,
      subtitle: pickLoc(data.location.subtitle, def.location.subtitle, te.location.subtitle, defTe.location.subtitle),
      addressLabel: te.location.addressLabel,
      addressLines:
        JSON.stringify(data.location.addressLines) !== JSON.stringify(def.location.addressLines)
          ? data.location.addressLines
          : te.location.addressLines,
      directionsLabel: te.location.directionsLabel,
      note: pickLoc(data.location.note, def.location.note, te.location.note, defTe.location.note),
    },
    closing: {
      ...data.closing,
      eyebrow: pickLoc(data.closing.eyebrow, def.closing.eyebrow, te.closing.eyebrow, defTe.closing.eyebrow),
      heading: pickLoc(data.closing.heading, def.closing.heading, te.closing.heading, defTe.closing.heading),
      message: pickLoc(data.closing.message, def.closing.message, te.closing.message, defTe.closing.message),
      dateLabel: pickLoc(data.closing.dateLabel, def.closing.dateLabel, te.closing.dateLabel, defTe.closing.dateLabel),
    },
  };
}
