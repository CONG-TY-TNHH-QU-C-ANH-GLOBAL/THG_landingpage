import { Suspense, lazy, useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useParams,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nProvider, Language, useI18n } from "@/lib/i18n";
import { LarkPricingProvider } from "@/components/pricing/LarkPricingProvider";
import ErrorBoundary from "@/components/ErrorBoundary";
import { ConsentBanner } from "@/components/cookie/ConsentBanner";
import { TrackingScripts } from "@/components/analytics/TrackingScripts";
import { FloatingContact } from "@/components/FloatingContact";
import { PrerenderSignal } from "@/components/seo/PrerenderSignal";
import { captureUtmOnce } from "@/lib/utm";
import { routeIdentity } from "@/lib/catalogRoutes";
import { loadBlogDetail, loadEventDetail } from "@/lib/articleNavigation";

// QueryClient — singleton across re-renders. CMS content has 5min stale time,
// so refetches are cheap. Consider hydration once SSR/prerender lands.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const Index = lazy(() => import("./pages/Index"));
const PolicyPage = lazy(() => import("./pages/PolicyPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const THGFulfillPage = lazy(() => import("./pages/THGFulfillPage"));
const THGExpressPage = lazy(() => import("./pages/THGExpressPage"));
const THGWarehousePage = lazy(() => import("./pages/THGWarehousePage"));
const THGOrderPage = lazy(() => import("./pages/order/THGOrderPage"));
const THGLabelPage = lazy(() => import("./pages/label/THGLabelPage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const InternationalPricingPage = lazy(() => import("./pages/InternationalPricingPage"));
const DomesticPricingPage = lazy(() => import("./pages/DomesticPricingPage"));
const ChinhNgachPricingPage = lazy(() => import("./pages/ChinhNgachPricingPage"));
const CatalogPage = lazy(() => import("./pages/CatalogPage"));
const ShippingPolicyPage = lazy(() => import("./pages/ShippingPolicyPage"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"));
const BlogDetailPage = lazy(loadBlogDetail);
const CareersPage = lazy(() => import("./pages/CareersPage"));
const JobDetailPage = lazy(() => import("./pages/JobDetailPage"));
const TrackingPage = lazy(() => import("./pages/TrackingPage"));
const CommunityPage = lazy(() => import("./pages/community/CommunityPage"));
const CommunityQuestionPage = lazy(() => import("./pages/community/CommunityQuestionPage"));
const CommunityReviewsListPage = lazy(() => import("./pages/community/CommunityReviewsListPage"));
const CommunityReviewDetailPage = lazy(() => import("./pages/community/CommunityReviewDetailPage"));
const EventsPage = lazy(() => import("./pages/events/EventsPage"));
const EventDetailPage = lazy(loadEventDetail);
const CampaignsPage = lazy(() => import("./pages/campaigns/CampaignsPage"));
const CampaignDetailPage = lazy(() => import("./pages/campaigns/CampaignDetailPage"));
const MonthlySourcingPage = lazy(() => import("./pages/monthly-sourcing/MonthlySourcingPage"));
const ChristmasPage = lazy(() => import("./pages/christmas/ChristmasPage"));

/** Scroll after lazy routes mount; collection switches keep their position. */
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  const identity = routeIdentity(pathname);
  const hashNavigation = hash ? key : null;
  useEffect(() => {
    if (hash) {
      let id: string;
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        id = hash.slice(1);
      }
      document.getElementById(id)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [identity, hash, hashNavigation]);
  return null;
};

/**
 * UtmCapture — runs once on first mount to snapshot incoming utm_* / gclid /
 * fbclid params + the referring page into sessionStorage. Lead and applicant
 * forms read the snapshot on submit so marketing keeps attribution even when
 * the user wanders across pages before converting.
 */
const UtmCapture = () => {
  useEffect(() => {
    captureUtmOnce();
  }, []);
  return null;
};

const PublicTracking = () => {
  const { pathname } = useLocation();
  if (/^\/(?:(?:[a-z]{2})\/)?blog-preview\//i.test(pathname)) return null;
  return <><UtmCapture /><TrackingScripts /></>;
};

/**
 * LangLayout — validates the :lang URL prefix, syncs it to I18n context,
 * and redirects invalid lang codes to /vi/rest-of-path.
 */
const VALID_LANGS: Language[] = ["en", "vi", "zh"];

const LangLayout = () => {
  const { lang } = useParams<{ lang: string }>();
  const { setLanguage } = useI18n();
  const location = useLocation();

  const isValid = !!lang && (VALID_LANGS as string[]).includes(lang);

  useEffect(() => {
    if (isValid) setLanguage(lang as Language);
  }, [lang, isValid, setLanguage]);

  if (!isValid) {
    // Legacy URL (e.g., /thg-fulfill, /blog/my-post) or unknown lang code —
    // redirect to /vi so old links keep working (nginx try_files serves
    // index.html for all paths, so React handles this).
    // If the first segment looks like a WRONG 2-letter locale (e.g. /fr/policy),
    // strip it so we land on /vi/policy — keeping it would produce /vi/fr/policy,
    // which matches no route and 404s. Real legacy slugs (not 2-letter) are kept.
    const looksLikeLocale = !!lang && /^[a-z]{2}$/i.test(lang);
    const rest = looksLikeLocale ? location.pathname.slice(lang!.length + 1) : location.pathname;
    return <Navigate to={`/vi${rest}`} replace />;
  }

  return <Outlet />;
};

/**
 * AppRoutes — uses location.key on ErrorBoundary to force clean React remounts
 * on every route change, preventing GTranslate-modified DOM nodes from causing
 * React reconciliation crashes (the root cause of the blank page bug).
 */
const AppRoutes = () => {
  const location = useLocation();
  return (
    <>
      <Suspense
        fallback={
          <div className="h-screen w-full flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
          </div>
        }
      >
        <ScrollToTop />
        <ErrorBoundary key={routeIdentity(location.pathname)}>
          <Routes>
            {/* Root redirect — send bare / to default locale */}
            <Route path="/" element={<Navigate to="/vi" replace />} />
            {/* Lang-prefixed routes — /:lang validates and syncs language state */}
            <Route path="/:lang" element={<LangLayout />}>
              <Route index element={<Index />} />
              <Route path="policy" element={<PolicyPage />} />
              <Route path="shipping-policy" element={<ShippingPolicyPage />} />
              <Route path="privacy" element={<PrivacyPage />} />
              <Route path="blog" element={<BlogPage />} />
              <Route path="blog/:slug" element={<BlogDetailPage />} />
              <Route path="blog-preview/:token" element={<BlogDetailPage />} />
              <Route path="international-pricing" element={<InternationalPricingPage />} />
              <Route path="domestic-pricing" element={<DomesticPricingPage />} />
              <Route path="chinh-ngach-pricing" element={<ChinhNgachPricingPage />} />
              <Route path="thg-fulfill" element={<THGFulfillPage />} />
              <Route path="thg-express" element={<THGExpressPage />} />
              <Route path="thg-warehouse" element={<THGWarehousePage />} />
              <Route path="thg-order" element={<THGOrderPage />} />
              <Route path="thg-label" element={<THGLabelPage />} />
              {/* One route with an optional segment so switching collections keeps the
                  same CatalogPage instance (no remount, no refetch of the rail). */}
              <Route path="catalog/:collection?" element={<CatalogPage />} />
              <Route path="christmas" element={<ChristmasPage />} />
              <Route path="tracking" element={<TrackingPage />} />
              <Route path="careers" element={<CareersPage />} />
              <Route path="careers/:slug" element={<JobDetailPage />} />
              <Route path="events" element={<EventsPage />} />
              <Route path="events/:slug" element={<EventDetailPage />} />
              <Route path="campaigns" element={<CampaignsPage />} />
              <Route path="campaigns/:slug" element={<CampaignDetailPage />} />
              <Route path="top-nguon-hang/:slug" element={<MonthlySourcingPage />} />
              <Route path="community" element={<CommunityPage />} />
              {/* Static "reviews" segment outranks the dynamic :slug in v6. */}
              <Route path="community/reviews" element={<CommunityReviewsListPage />} />
              <Route path="community/reviews/:slug" element={<CommunityReviewDetailPage />} />
              <Route path="community/:slug" element={<CommunityQuestionPage />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </Suspense>
    </>
  );
};

const App = () => (
  <ErrorBoundary>
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <I18nProvider>
          <TooltipProvider>
            <Sonner />
            <BrowserRouter>
              <LarkPricingProvider>
                <PrerenderSignal />
                <PublicTracking />
                <AppRoutes />
                <FloatingContact />
                <ConsentBanner />
              </LarkPricingProvider>
            </BrowserRouter>
          </TooltipProvider>
        </I18nProvider>
      </QueryClientProvider>
    </HelmetProvider>
  </ErrorBoundary>
);

export default App;
