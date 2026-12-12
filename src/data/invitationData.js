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
    hostName: 'Bomma Family',
    dateText: '20 December 2026',
    timeSubtext: 'Sunday · 3:36 AM',
  },

  hero: {
    mantra: '॥ श्री गणेशाय नमः ॥',
    eyebrow: 'With Warm Hearts & Blessings',
    hostName: 'Bomma Family',
    inviteLine: 'Invites you to',
    eventTitle: 'Housewarming',
    ceremonyTag: 'Ceremony',
    quickSummary: '20 December 2026  ·  3:36 AM',
  },

  homeShowcase: {
    enabled: true,
    eyebrow: 'Our New Home',
    badge: 'Bomma Family Residence',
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
    videoBadge: 'Bomma Family',
    videoLabel: 'Family Portrait',
    videoOverlayTitle: 'With Love from Our Family',
    videoOverlaySub: 'Tap to watch our invitation message',
    placeholderTitle: 'Family Video / Photo Space',
    placeholderHint: 'Ready for your family video or portrait photo',
    videoSrc: '/family-portrait.jpg',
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
      hostName: 'బొమ్మ కుటుంబం',
      inviteLine: 'మీకు ఆహ్వానం పలుకుచున్నది',
      eventTitle: 'గృహప్రవేశం',
      ceremonyTag: 'శుభ వేడుక',
      quickSummary: '20 డిసెంబర్ 2026  ·  తె.జా. 3:36 గం॥',
    },
    homeShowcase: {
      eyebrow: 'మా నూతన గృహం',
      badge: 'బొమ్మ వారి నూతన నివాసం',
      caption: 'ప్రేమ, శాంతి మరియు మధుర జ్ఞాపకాలతో నిండిన మా కొత్త ఇల్లు.',
      placeholderTitle: 'నూతన గృహ చిత్రం',
      placeholderHint: 'మా కొత్త ఇంటి ఫోటో త్వరలో చేర్చబడుతుంది',
    },
    familyBlessing: {
      quote: 'కొత్త ద్వారం, కొత్త ఆరంభం — ప్రేమ మరియు ఆశీస్సులతో నిండిన గృహం.',
      subMessage:
        'మా గృహప్రవేశ శుభకార్యానికి మీ ఆగమనం, ఆశీస్సులు మాకు ఎంతో ఆనందాన్ని ఇస్తాయి.',
      videoBadge: 'బొమ్మ కుటుంబం',
      videoLabel: 'కుటుంబ చిత్రం',
      videoOverlayTitle: 'మా కుటుంబం నుండి ప్రేమపూర్వక ఆహ్వానం',
      videoOverlaySub: 'మా ఆహ్వాన సందేశాన్ని చూడండి',
      placeholderTitle: 'కుటుంబ వీడియో / ఫోటో స్థలం',
      placeholderHint: 'కుటుంబ వీడియో లేదా ఫోటో త్వరలో చేర్చబడుతుంది',
      readySoonLabel: 'మీడియా త్వరలో',
      sendBlessingsLabel: 'ఆశీస్సులు పంపండి',
      blessingsSentLabel: 'ఆశీస్సులు పంపారు',
      playLabel: 'ప్లే',
      pauseLabel: 'పాజ్',
      soundOnLabel: 'సౌండ్ ఆన్',
      unmuteLabel: 'అన్‌మ్యూట్',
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
      calendarTitle: 'బొమ్మ కుటుంబం గృహప్రవేశం',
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
        safeRemote.familyBlessing?.videoSrc === '/family-invite-video.mp4'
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

/**
 * Resolves a localized view of INVITATION_DATA for the active language ('en' | 'te'),
 * automatically falling back to English data for shared URLs, media, and visibility flags.
 */
export function getLocalizedInvitation(data, lang = 'en') {
  if (lang !== 'te') return data;
  const te = data.telugu || INVITATION_DATA.telugu;

  return {
    ...data,
    hero: {
      ...data.hero,
      ...te.hero,
    },
    homeShowcase: {
      ...data.homeShowcase,
      ...te.homeShowcase,
    },
    familyBlessing: {
      ...data.familyBlessing,
      ...te.familyBlessing,
    },
    theDay: {
      ...data.theDay,
      eyebrow: te.theDay.eyebrow,
      lunchNote: te.theDay.lunchNote,
      cards: data.theDay.cards.map((card) => {
        if (card.id === 'date') {
          return {
            ...card,
            label: te.theDay.dateLabel,
            value: te.theDay.dateValue,
            subtext: te.theDay.dateSubtext,
          };
        }
        if (card.id === 'time') {
          return {
            ...card,
            label: te.theDay.timeLabel,
            value: te.theDay.timeValue,
            subtext: te.theDay.timeSubtext,
          };
        }
        return card;
      }),
      momentsCard: {
        ...data.theDay.momentsCard,
        label: te.theDay.momentsLabel,
        title: te.theDay.momentsTitle,
        comingSoonSubtext: te.theDay.momentsComingSoon,
        linkSubtext: te.theDay.momentsLinkSubtext,
      },
      uiLabels: {
        watchLive: te.theDay.watchLiveLabel,
        addToCalendar: te.theDay.addToCalendarLabel,
        appleSaved: te.theDay.appleSavedLabel,
      },
      calendarEvent: {
        ...data.theDay.calendarEvent,
        title: te.theDay.calendarTitle || data.theDay.calendarEvent.title,
      },
    },
    location: {
      ...data.location,
      ...te.location,
    },
    closing: {
      ...data.closing,
      ...te.closing,
    },
  };
}
