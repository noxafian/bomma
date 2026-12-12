import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import BackgroundScene from './components/BackgroundScene.jsx';
import ClosingSection from './components/ClosingSection.jsx';
import FamilyBlessingVideoSection from './components/FamilyBlessingVideoSection.jsx';
import FloatingLanguageToggle from './components/FloatingLanguageToggle.jsx';
import HeroInviteHeader from './components/HeroInviteHeader.jsx';
import HomeShowcaseSection from './components/HomeShowcaseSection.jsx';
import InvitationStage from './components/InvitationStage.jsx';
import LanguageSelection from './components/LanguageSelection.jsx';
import LocationSection from './components/LocationSection.jsx';
import OpeningGreeting from './components/OpeningGreeting.jsx';
import RosePetalsShower from './components/RosePetalsShower.jsx';
import ScrollProgressBar from './components/ScrollProgressBar.jsx';
import SectionDivider from './components/SectionDivider.jsx';
import TheDaySection from './components/TheDaySection.jsx';
import { getLocalizedInvitation, INVITATION_DATA } from './data/invitationData.js';
import { isAdminAuthenticated, setAdminSession } from './lib/adminAuth.js';
import { subscribeToInvitation, trackWebsiteVisit } from './lib/invitationService.js';

const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard.jsx'));
const AdminLogin = lazy(() => import('./components/admin/AdminLogin.jsx'));

function isPathAdmin(pathname) {
  const normalized = (pathname || '/').replace(/\/+$/, '').toLowerCase() || '/';
  return normalized === '/admin' || normalized.startsWith('/admin/');
}

export default function App() {
  const appRef = useRef(null);
  const trackedVisitRef = useRef(false);

  const [isAdminRoute, setIsAdminRoute] = useState(() => isPathAdmin(window.location.pathname));
  const [adminLoggedIn, setAdminLoggedIn] = useState(() => isAdminAuthenticated());
  const [greetingDone, setGreetingDone] = useState(false);
  const [languageChosen, setLanguageChosen] = useState(false);
  const [language, setLanguage] = useState('en');
  const [invitationData, setInvitationData] = useState(INVITATION_DATA);
  const [permissionIssue, setPermissionIssue] = useState(false);

  const pointerRef = useRef({
    x: 0.5,
    y: 0.45,
    targetX: 0.5,
    targetY: 0.45,
  });

  // Sync browser back/forward navigation between / and /admin + apply noindex on /admin
  useEffect(() => {
    const handlePopState = () => {
      setIsAdminRoute(isPathAdmin(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (isAdminRoute) {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute('content', 'noindex, nofollow, noarchive');
    } else if (robotsMeta) {
      robotsMeta.remove();
    }
  }, [isAdminRoute]);

  // Keep single-document live sync active on both `/` and `/admin` (O(1): 1 doc read)
  useEffect(() => {
    const unsubscribe = subscribeToInvitation(
      (data) => {
        setInvitationData(data);
        setPermissionIssue(false);
      },
      (err) => {
        if (err?.code === 'permission-denied') {
          setPermissionIssue(true);
        }
      }
    );
    return unsubscribe;
  }, []);

  // Track visitor opens & unique devices only when viewing the main invitation (/)
  useEffect(() => {
    if (isAdminRoute || trackedVisitRef.current) return;
    trackedVisitRef.current = true;
    trackWebsiteVisit();
  }, [isAdminRoute]);

  useEffect(() => {
    const root = appRef.current;
    if (!root) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    if (reducedMotion || !finePointer) {
      return undefined;
    }

    let rafId = 0;

    const tick = () => {
      const p = pointerRef.current;
      const dx = p.targetX - p.x;
      const dy = p.targetY - p.y;

      p.x += dx * 0.085;
      p.y += dy * 0.085;

      const tiltY = (p.x - 0.5) * 0.9;
      const tiltX = (0.5 - p.y) * 0.75;

      root.style.setProperty('--mx', `${(p.x * 100).toFixed(2)}%`);
      root.style.setProperty('--my', `${(p.y * 100).toFixed(2)}%`);
      root.style.setProperty('--tilt-x', `${tiltX.toFixed(3)}deg`);
      root.style.setProperty('--tilt-y', `${tiltY.toFixed(3)}deg`);

      if (Math.abs(dx) > 0.0004 || Math.abs(dy) > 0.0004) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event) => {
      pointerRef.current.targetX = Math.min(1, Math.max(0, event.clientX / window.innerWidth));
      pointerRef.current.targetY = Math.min(1, Math.max(0, event.clientY / window.innerHeight));
      scheduleTick();
    };

    const handlePointerLeave = () => {
      pointerRef.current.targetX = 0.5;
      pointerRef.current.targetY = 0.45;
      scheduleTick();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  // Track scroll progress smoothly on both mobile touch and desktop
  useEffect(() => {
    const root = appRef.current;
    if (!root) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let scrollRaf = 0;
    const updateScrollVars = () => {
      scrollRaf = 0;
      const scrollTop = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
      root.style.setProperty('--scroll-progress', progress.toFixed(4));
      root.style.setProperty('--scroll-px', `${scrollTop.toFixed(1)}px`);
    };

    const handleScroll = () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(updateScrollVars);
      }
    };

    updateScrollVars();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (scrollRaf) {
        window.cancelAnimationFrame(scrollRaf);
      }
    };
  }, [isAdminRoute, greetingDone, languageChosen]);

  const navigateTo = useCallback((path) => {
    window.history.pushState({}, '', path);
    setIsAdminRoute(isPathAdmin(path));
    window.scrollTo(0, 0);
  }, []);

  const handleFinishGreeting = useCallback(() => {
    setGreetingDone(true);
    window.scrollTo(0, 0);
  }, []);

  const handleSelectLanguage = useCallback((lang) => {
    setLanguage(lang);
    setLanguageChosen(true);
    window.scrollTo(0, 0);
  }, []);

  const handleLogout = useCallback(() => {
    setAdminSession(false);
    setAdminLoggedIn(false);
  }, []);

  const localizedData = useMemo(
    () => getLocalizedInvitation(invitationData, language),
    [invitationData, language]
  );

  const showGreeting = Boolean(invitationData.openingGreeting?.enabled) && !greetingDone;
  const showLanguageScreen =
    !showGreeting &&
    invitationData.effects?.languageSelectionEnabled !== false &&
    !languageChosen;

  return (
    <div ref={appRef} className="app-shell" lang={language === 'te' ? 'te' : 'en'}>
      <BackgroundScene pointerRef={pointerRef} />

      {isAdminRoute ? (
        <Suspense fallback={<div className="admin-login-shell">Loading Admin Studio...</div>}>
          {adminLoggedIn ? (
            <AdminDashboard
              liveConfig={invitationData}
              permissionIssue={permissionIssue}
              onLogout={handleLogout}
              onOpenSite={() => navigateTo('/')}
            />
          ) : (
            <AdminLogin
              onSuccess={() => setAdminLoggedIn(true)}
              onBackToSite={() => navigateTo('/')}
            />
          )}
        </Suspense>
      ) : showGreeting ? (
        <OpeningGreeting
          data={invitationData.openingGreeting}
          onEnter={handleFinishGreeting}
        />
      ) : showLanguageScreen ? (
        <LanguageSelection
          defaultLang={invitationData.effects?.defaultLanguage || 'en'}
          onSelectLanguage={handleSelectLanguage}
        />
      ) : (
        <div className="main-stage-enter">
          <ScrollProgressBar />
          <FloatingLanguageToggle language={language} onChange={setLanguage} />
          {invitationData.effects?.rosePetalsEnabled !== false && <RosePetalsShower />}

          <InvitationStage>
            <HeroInviteHeader data={localizedData.hero} />

            {localizedData.homeShowcase?.enabled && (
              <>
                <SectionDivider spacing="md" />
                <HomeShowcaseSection data={localizedData.homeShowcase} />
              </>
            )}

            {localizedData.familyBlessing?.enabled && (
              <>
                <SectionDivider spacing="md" />
                <FamilyBlessingVideoSection data={localizedData.familyBlessing} />
              </>
            )}

            <SectionDivider spacing="md" />
            <TheDaySection data={localizedData.theDay} />

            {localizedData.location?.enabled && (
              <>
                <SectionDivider spacing="md" />
                <LocationSection data={localizedData.location} />
              </>
            )}

            <SectionDivider spacing="md" />
            <ClosingSection data={localizedData.closing} />
          </InvitationStage>
        </div>
      )}
    </div>
  );
}
