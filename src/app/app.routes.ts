import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, ResolveFn, Router, Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { SpacesPage } from './pages/spaces/spaces';
import { SpaceDetailPage } from './pages/space-detail/space-detail';
import { findSpace, Space } from './data/spaces';
import { LocationPage } from './pages/location/location';
import { ContactPage } from './pages/contact/contact';
import { PrivacyPolicyPage } from './pages/legal/privacy-policy/privacy-policy';
import { TermsOfServicePage } from './pages/legal/terms-of-service/terms-of-service';

// Space pages: unknown slugs go back to the list; the title and banner come from data/spaces.ts
const spaceFrom = (route: ActivatedRouteSnapshot): Space => findSpace(route.paramMap.get('slug'))!;

const spaceExists: CanActivateFn = (route) =>
    findSpace(route.paramMap.get('slug')) ? true : inject(Router).createUrlTree(['/spaces']);

const spaceTitle: ResolveFn<string> = (route) =>
    `${spaceFrom(route).name} – ${spaceFrom(route).use} Space for Lease | Clubhouse Center`;

const spaceResolvers = {
    heroEyebrow: ((route) => `${spaceFrom(route).use} · ${spaceFrom(route).floor}`) as ResolveFn<string>,
    heroTitle: ((route) => spaceFrom(route).name) as ResolveFn<string>,
    heroSubtitle: ((route) => spaceFrom(route).tagline) as ResolveFn<string>,
    description: ((route) => {
        const s = spaceFrom(route);
        return `${s.name} at Clubhouse Center: ${s.size} of ${s.use.toLowerCase()} space for lease in Hunt Valley, MD. ${s.tagline}.`;
    }) as ResolveFn<string>,
    image: ((route) => spaceFrom(route).cover) as ResolveFn<string>,
};

// `title` sets the browser tab title; `data.description` is used for the meta description
// and social previews (see AppComponent). `heroEyebrow`/`heroTitle`/`heroSubtitle` fill the banner on inner pages.
export const routes: Routes = [
    {
        path: '',
        component: HomePage,
        title: 'Clubhouse Center | Office, Warehouse & Retail Space in Hunt Valley, MD',
        data: { description: 'Premium office and industrial space for lease in Hunt Valley, MD. Flexible floor plans, modern amenities, and convenient access. Schedule a tour today.' }
    },
    {
        path: 'spaces',
        component: SpacesPage,
        title: 'Available Spaces | Clubhouse Center – Hunt Valley, MD',
        data: { heroEyebrow: 'Now Leasing', heroTitle: 'Available Spaces', heroSubtitle: 'Office, industrial, and retail space ready now in Hunt Valley, MD', description: 'See every office, industrial, and retail space available now at Clubhouse Center in Hunt Valley, MD, with sizes, rates, photos, and floor plans.' }
    },
    {
        path: 'spaces/:slug',
        component: SpaceDetailPage,
        canActivate: [spaceExists],
        title: spaceTitle,
        resolve: spaceResolvers,
        data: { heroParent: { label: 'Available Spaces', link: '/spaces' } }
    },
    // Old Suite J page - kept so existing links and bookmarks still work
    { path: 'listing', redirectTo: 'spaces/suite-j' },
    {
        path: 'contact',
        component: ContactPage,
        title: 'Contact Us | Clubhouse Center',
        data: { heroEyebrow: 'Get in Touch', heroTitle: 'Contact Us', heroSubtitle: 'Ask about available space or schedule a tour with our leasing team', description: 'Contact the Clubhouse Center leasing team to ask about available office, warehouse, and retail space or to schedule a tour in Hunt Valley, MD.' }
    },
    // Property Overview was merged into the home page - old links go there
    { path: 'property-overview', redirectTo: '' },
    { path: 'propertyOverview', redirectTo: '' },
    {
        path: 'location',
        component: LocationPage,
        title: 'Location | Clubhouse Center – Hunt Valley, MD',
        data: { heroEyebrow: 'Hunt Valley, Maryland', heroTitle: 'Location', heroSubtitle: 'Minutes from I-83, I-695, the Light Rail, and BWI', description: 'Clubhouse Center at 300 Clubhouse Road, Hunt Valley, MD offers easy access to I-83, I-695, the light rail, BWI Airport, and the Port of Baltimore.' }
    },
    {
        path: 'legal/privacy-policy',
        component: PrivacyPolicyPage,
        title: 'Privacy Policy | Clubhouse Center',
        data: { heroEyebrow: 'Legal', heroTitle: 'Privacy Policy', description: 'How Clubhouse Center collects, uses, and protects information submitted through this website.' }
    },
    {
        path: 'legal/terms-of-service',
        component: TermsOfServicePage,
        title: 'Terms of Service | Clubhouse Center',
        data: { heroEyebrow: 'Legal', heroTitle: 'Terms of Service', description: 'Terms governing the use of the Clubhouse Center website.' }
    },
    // Catch-all: redirect any unknown paths to home
    { path: '**', redirectTo: '' }
];
