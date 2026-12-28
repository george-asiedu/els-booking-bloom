import { lazy, Suspense, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { Toaster } from "@/components/ui/toaster";
import { InstallGuide } from "@/components/security/InstallApp";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
import { ThemeProvider } from "@/hooks/useTheme";
import { ProcessingProvider } from "@/components/ProcessingOverlay";
import { useStudio } from "@/hooks/useStudio";
import { AuthProvider } from "@/hooks/useAuth";
import { StudioProvider } from "@/hooks/useStudio";
import { ProtectedRoute } from "@/components/admin/ProtectedRoute";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SessionGuard } from "@/components/SessionGuard";
import { StudioTheme } from "@/components/StudioTheme";
import { FeatureRoute } from "@/components/FeatureRoute";
import { Analytics } from "@vercel/analytics/react";
import { ApiError, studioStore } from "@/lib/apiClient";
import { PlatformAuthProvider } from "@/hooks/usePlatformAuth";
import { PlatformProtectedRoute } from "./pages/platform/PlatformProtectedRoute";
import { PlatformLayout } from "./pages/platform/PlatformLayout";
import { hideSplash } from "@/lib/splash";

// Route components are code-split so each page loads on demand — the initial
// bundle stays small and the admin/platform areas never ship to customers.
const Index = lazy(() => import("./pages/Index"));
const Services = lazy(() => import("./pages/Services"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Book = lazy(() => import("./pages/Book"));
const Shop = lazy(() => import("./pages/Shop"));
const ShopHome = lazy(() => import("./pages/ShopHome"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const AdminCoupons = lazy(() => import("./pages/admin/AdminCoupons"));
const OrderCallback = lazy(() => import("./pages/OrderCallback"));
const BookingCallback = lazy(() => import("./pages/BookingCallback"));
const StudioContact = lazy(() => import("./pages/Contact"));
const PlatformContact = lazy(() => import("./pages/PlatformContact"));
const About = lazy(() => import("./pages/legal/About"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Login = lazy(() => import("./pages/auth/Login"));
const Signup = lazy(() => import("./pages/auth/Signup"));
const ForgotPassword = lazy(() => import("./pages/auth/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/auth/ResetPassword"));
const Account = lazy(() => import("./pages/account/Account"));
const Reviews = lazy(() => import("./pages/Reviews"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminAppointments = lazy(() => import("./pages/admin/AdminAppointments"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminServices = lazy(() => import("./pages/admin/AdminServices"));
const AdminGallery = lazy(() => import("./pages/admin/AdminGallery"));
const AdminHours = lazy(() => import("./pages/admin/AdminHours"));
const AdminReviews = lazy(() => import("./pages/admin/AdminReviews"));
const AdminAppearance = lazy(() => import("./pages/admin/AdminAppearance"));
const AdminFeatureRequests = lazy(() => import("./pages/admin/AdminFeatureRequests"));
const AdminSecurity = lazy(() => import("./pages/admin/AdminSecurity"));
const AdminCalendar = lazy(() => import("./pages/admin/AdminCalendar"));
const AdminStaff = lazy(() => import("./pages/admin/AdminStaff"));
const AdminVouchers = lazy(() => import("./pages/admin/AdminVouchers"));
const AdminExpenses = lazy(() => import("./pages/admin/AdminExpenses"));
const AdminInsights = lazy(() => import("./pages/admin/AdminInsights"));
const AdminLearn = lazy(() => import("./pages/admin/AdminLearn"));
const PlatformTraining = lazy(() => import("./pages/platform/PlatformTraining"));
const PayBill = lazy(() => import("./pages/PayBill"));
const AdminBills = lazy(() => import("./pages/admin/AdminBills"));
const AdminSales = lazy(() => import("./pages/admin/AdminSales"));
const AdminStorage = lazy(() => import("./pages/admin/AdminStorage"));
const RiderDelivery = lazy(() => import("./pages/RiderDelivery"));
const GiftCards = lazy(() => import("./pages/GiftCards"));
const GiftCardCallback = lazy(() => import("./pages/GiftCards").then((m) => ({ default: m.GiftCardCallback })));
const AdminOnboarding = lazy(() => import("./pages/admin/AdminOnboarding"));
const AdminPromos = lazy(() => import("./pages/admin/AdminPromos"));
const AdminBilling = lazy(() => import("./pages/admin/AdminBilling"));
const AdminTestimonial = lazy(() => import("./pages/admin/AdminTestimonial"));
const AdminDomain = lazy(() => import("./pages/admin/AdminDomain"));
const AdminAnalytics = lazy(() => import("./pages/admin/AdminAnalytics"));
const AdminContact = lazy(() => import("./pages/admin/AdminContact"));
const AdminCategories = lazy(() => import("./pages/admin/AdminCategories"));
const AdminPayments = lazy(() => import("./pages/admin/AdminPayments"));
const AdminProducts = lazy(() => import("./pages/admin/AdminProducts"));
const AdminProductCategories = lazy(() => import("./pages/admin/AdminProductCategories"));
const AdminOrders = lazy(() => import("./pages/admin/AdminOrders"));
const AdminTransactions = lazy(() => import("./pages/admin/AdminTransactions"));
const AdminCommerce = lazy(() => import("./pages/admin/AdminCommerce"));
const PaymentCallback = lazy(() => import("./pages/PaymentCallback"));
const PlatformLogin = lazy(() => import("./pages/platform/PlatformLogin"));
const PlatformForgotPassword = lazy(() => import("./pages/platform/PlatformForgotPassword"));
const PlatformResetPassword = lazy(() => import("./pages/platform/PlatformResetPassword"));
const PlatformDashboard = lazy(() => import("./pages/platform/PlatformDashboard"));
const PlatformStudioNew = lazy(() => import("./pages/platform/PlatformStudioNew"));
const PlatformStudioDetail = lazy(() => import("./pages/platform/PlatformStudioDetail"));
const PlatformRequests = lazy(() => import("./pages/platform/PlatformRequests"));
const PlatformAudit = lazy(() => import("./pages/platform/PlatformAudit"));
const PlatformActivity = lazy(() => import("./pages/platform/PlatformActivity"));
const PlatformReviews = lazy(() => import("./pages/platform/PlatformReviews"));
const PlatformTransactions = lazy(
  () => import("./pages/platform/PlatformTransactions"),
);
const PlatformBilling = lazy(() => import("./pages/platform/PlatformBilling"));
const PlatformJobs = lazy(() => import("./pages/platform/PlatformJobs"));
const PlatformUsers = lazy(() => import("./pages/platform/PlatformUsers"));
const PlatformEarnings = lazy(() => import("./pages/platform/PlatformEarnings"));
const AdminCustomers = lazy(() => import("./pages/admin/AdminCustomers"));
const PlatformSettings = lazy(() => import("./pages/platform/PlatformSettings"));
const StudioEntry = lazy(() => import("./pages/StudioEntry"));
const StudioLogin = lazy(() => import("./pages/StudioLogin"));
const PlatformLanding = lazy(() => import("./pages/PlatformLanding"));
const Discover = lazy(() => import("./pages/Discover"));
const Onboarding = lazy(() => import("./pages/onboarding/Onboarding"));
const Privacy = lazy(() => import("./pages/legal/Privacy"));
const Terms = lazy(() => import("./pages/legal/Terms"));
const StaffPortal = lazy(() => import("./pages/staff/StaffPortal"));
const Refunds = lazy(() => import("./pages/legal/Refunds"));
const StudioPolicies = lazy(() => import("./pages/StudioPolicies"));

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-background">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
  </div>
);

// Mounted inside the route Suspense, so it runs once the first page's code has
// loaded. The two landing pages hide the loading screen themselves when their
// content is ready; every other page is ready as soon as it renders.
const SplashController = () => {
  const { pathname } = useLocation();
  const isLanding = pathname === "/" || pathname === "/welcome";
  useEffect(() => {
    if (!isLanding) hideSplash();
  }, [isLanding]);
  return null;
};

// The apex "/" shows the Zuri platform landing page, unless a studio is active
// (subdomain in prod, or /s/:slug / impersonation locally) — then it's that
// studio's storefront.
// /contact: a studio's own page on its site, the Zuri company's on the main site.
const Contact = () => (studioStore.getSlug() ? <StudioContact /> : <PlatformContact />);

const RootRoute = () => {
  const { features, isLoading } = useStudio();
  if (!studioStore.getSlug()) return <PlatformLanding />;
  // A Zuri Stores (shop only) opens on its shop.
  if (!isLoading && features.booking === false) return <ShopHome />;
  return <Index />;
};

// Guards all /admin/* pages once and keeps the sidebar mounted while a page's
// chunk loads (only the content area shows a spinner), so navigating between
// admin sections no longer flashes a blank full-screen loader.
const AdminOutlet = () => (
  <ProtectedRoute requireAdmin>
    <Suspense
      fallback={
        <AdminLayout>
          <div className="flex justify-center py-24">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </AdminLayout>
      }
    >
      <Outlet />
    </Suspense>
  </ProtectedRoute>
);

// Same pattern for the platform console: guard once, keep the chrome mounted
// while a page's chunk loads.
const PlatformOutlet = () => (
  <PlatformProtectedRoute>
    <Suspense
      fallback={
        <PlatformLayout>
          <div className="flex justify-center py-24">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </PlatformLayout>
      }
    >
      <Outlet />
    </Suspense>
  </PlatformProtectedRoute>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Reuse cached data across page visits; only refetch when it's stale or
      // a mutation invalidates it. Stops the same GET firing on every navigation.
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 30 * 60 * 1000, // keep unused data cached for 30 minutes
      refetchOnWindowFocus: false,
      // One retry for a network blip or a 5xx. Never for a 4xx: a 404 won't
      // fix itself, and retrying a 429 (rate limited) only uses up more of
      // the allowance.
      retry: (failureCount, error) =>
        failureCount < 1 && !(error instanceof ApiError && error.status < 500),
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
   <StudioProvider>
    <ProcessingProvider>
    <AuthProvider>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Analytics />
          <BrowserRouter>
            <ScrollToTop />
            <SessionGuard />
            <InstallGuide />
            <StudioTheme />
            <Suspense fallback={<PageLoader />}>
            <SplashController />
            <Routes>
              <Route path="/" element={<RootRoute />} />
              <Route path="/welcome" element={<PlatformLanding />} />
              <Route path="/discover" element={<Discover />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/onboarding/callback" element={<Onboarding />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/refunds" element={<Refunds />} />
              <Route path="/about" element={<About />} />
              <Route path="/policies" element={<StudioPolicies />} />
              <Route path="/s/:slug" element={<StudioEntry />} />
              <Route path="/services" element={<Services />} />
              <Route
                path="/gallery"
                element={
                  <FeatureRoute feature="gallery">
                    <Gallery />
                  </FeatureRoute>
                }
              />
              <Route path="/book" element={<Book />} />
              <Route
                path="/shop"
                element={
                  <FeatureRoute feature="commerce">
                    <ShopHome />
                  </FeatureRoute>
                }
              />
              <Route
                path="/shop/products"
                element={
                  <FeatureRoute feature="commerce">
                    <Shop />
                  </FeatureRoute>
                }
              />
              <Route
                path="/shop/:id"
                element={
                  <FeatureRoute feature="commerce">
                    <ProductDetail />
                  </FeatureRoute>
                }
              />
              <Route
                path="/cart"
                element={
                  <FeatureRoute feature="commerce">
                    <Cart />
                  </FeatureRoute>
                }
              />
              <Route
                path="/wishlist"
                element={
                  <FeatureRoute feature="commerce">
                    <Wishlist />
                  </FeatureRoute>
                }
              />
              <Route
                path="/checkout"
                element={
                  <FeatureRoute feature="commerce">
                    <Checkout />
                  </FeatureRoute>
                }
              />
              <Route path="/order/callback" element={<OrderCallback />} />
              <Route path="/delivery/:token" element={<RiderDelivery />} />
              <Route path="/pay/:token" element={<PayBill />} />
              <Route path="/gift-cards" element={<GiftCards />} />
              <Route path="/gift-cards/callback" element={<GiftCardCallback />} />
              <Route path="/booking/callback" element={<BookingCallback />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password/:token" element={<ResetPassword />} />
              <Route path="/account" element={<Account />} />
              <Route
                path="/review"
                element={
                  <FeatureRoute feature="reviews">
                    <Reviews />
                  </FeatureRoute>
                }
              />
              <Route path="/payment/callback" element={<PaymentCallback />} />
              
              {/* Admin Routes — one guard + persistent sidebar for all */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/staff"
                element={
                  <ProtectedRoute staffArea>
                    <StaffPortal />
                  </ProtectedRoute>
                }
              />
              <Route path="/studio-login" element={<StudioLogin />} />
              <Route path="/admin" element={<AdminOutlet />}>
                <Route index element={<AdminDashboard />} />
                <Route path="appointments" element={<AdminAppointments />} />
                <Route path="users" element={<AdminCustomers />} />
                <Route path="services" element={<AdminServices />} />
                <Route path="categories" element={<AdminCategories />} />
                <Route path="gallery" element={<AdminGallery />} />
                <Route path="hours" element={<AdminHours />} />
                <Route path="reviews" element={<AdminReviews />} />
                <Route path="appearance" element={<AdminAppearance />} />
                <Route path="promos" element={<AdminPromos />} />
                <Route path="coupons" element={<AdminCoupons />} />
                <Route path="billing" element={<AdminBilling />} />
                <Route path="testimonial" element={<AdminTestimonial />} />
                <Route path="domain" element={<AdminDomain />} />
                <Route path="feature-requests" element={<AdminFeatureRequests />} />
                <Route path="security" element={<AdminSecurity />} />
                <Route path="calendar" element={<AdminCalendar />} />
                <Route path="staff" element={<AdminStaff />} />
                <Route path="gift-cards" element={<AdminVouchers />} />
                <Route path="expenses" element={<AdminExpenses />} />
                <Route path="storage" element={<AdminStorage />} />
                <Route path="sales" element={<AdminSales />} />
                <Route path="bills" element={<AdminBills />} />
                <Route path="learn" element={<AdminLearn />} />
                <Route path="insights" element={<AdminInsights />} />
                <Route path="onboarding" element={<AdminOnboarding />} />
                <Route path="analytics" element={<AdminAnalytics />} />
                <Route path="contact" element={<AdminContact />} />
                <Route path="payments" element={<AdminPayments />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="product-categories" element={<AdminProductCategories />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="transactions" element={<AdminTransactions />} />
                <Route path="commerce" element={<AdminCommerce />} />
              </Route>

              {/* Platform (super-admin) Routes — own auth session */}
              <Route
                path="/platform"
                element={
                  <PlatformAuthProvider>
                    <Outlet />
                  </PlatformAuthProvider>
                }
              >
                <Route path="login" element={<PlatformLogin />} />
                <Route path="forgot-password" element={<PlatformForgotPassword />} />
                <Route path="reset-password/:token" element={<PlatformResetPassword />} />
                <Route element={<PlatformOutlet />}>
                  <Route index element={<PlatformDashboard />} />
                  <Route path="studios/new" element={<PlatformStudioNew />} />
                  <Route path="studios/:id" element={<PlatformStudioDetail />} />
                  <Route path="users" element={<PlatformUsers />} />
                  <Route path="earnings" element={<PlatformEarnings />} />
                  <Route path="requests" element={<PlatformRequests />} />
                  <Route path="training" element={<PlatformTraining />} />
                <Route path="reviews" element={<PlatformReviews />} />
                <Route path="transactions" element={<PlatformTransactions />} />
                  <Route path="billing" element={<PlatformBilling />} />
                  <Route path="jobs" element={<PlatformJobs />} />
                  <Route path="settings" element={<PlatformSettings />} />
                  <Route path="audit" element={<PlatformAudit />} />
                  <Route path="activity" element={<PlatformActivity />} />
                </Route>
              </Route>

              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </AuthProvider>
    </ProcessingProvider>
   </StudioProvider>
  </QueryClientProvider>
);

export default App;
