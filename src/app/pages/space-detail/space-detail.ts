import { Component, HostListener, OnDestroy, computed, effect, inject, signal, untracked } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';
import { ContactComponent } from '../../components/ContactForm/contact';
import { contactInfo } from '../../data/info';
import { findSpace, spaces, spaceMediaUrl, Space, SpaceFact } from '../../data/spaces';

interface MediaItem {
  type: 'video' | 'image';
  url: string;
  title: string;
}

// /spaces/:slug - one template for every space in data/spaces.ts.
// The route guard in app.routes.ts sends unknown slugs back to /spaces, so `space` is always set.
@Component({
  selector: 'app-space-detail',
  standalone: true,
  imports: [RouterModule, ContactComponent],
  templateUrl: './space-detail.html',
  styleUrls: ['./space-detail.css']
})
export class SpaceDetailPage implements OnDestroy {
  private route = inject(ActivatedRoute);
  private document = inject(DOCUMENT);

  contact = contactInfo;

  private slug = toSignal(this.route.paramMap.pipe(map(p => p.get('slug'))), {
    initialValue: this.route.snapshot.paramMap.get('slug'),
  });

  space = computed(() => findSpace(this.slug()) as Space);

  // Gallery photos/videos, then floor plans - one list so the lightbox can step through all of them
  gallery = computed(() => this.toMedia(this.space().media));
  floorPlans = computed(() => this.toMedia(this.space().floorPlans));
  lightboxItems = computed(() => [...this.gallery(), ...this.floorPlans()]);

  // Up to 5 tiles in the photo grid; the last one shows "+N" when there are more
  mosaic = computed(() => this.gallery().slice(0, 5));
  extraCount = computed(() => Math.max(0, this.gallery().length - 5));

  facts = computed<SpaceFact[]>(() => {
    const s = this.space();
    return [
      { label: 'Size', value: s.size },
      { label: 'Rate', value: s.rate + (s.rateNote ? ' ' + s.rateNote : '') },
      { label: 'Term', value: s.term },
      ...s.keyFacts,
    ];
  });

  info = computed<SpaceFact[]>(() => {
    const s = this.space();
    return [
      { label: 'Space Use', value: s.use },
      { label: 'Size', value: s.size },
      { label: 'Rental Rate', value: s.rate },
      { label: 'Rent Type', value: s.rentType },
      { label: 'Availability', value: s.availability },
      { label: 'Term', value: s.term },
      { label: 'Build-Out', value: s.buildOut },
      { label: 'Space Condition', value: s.condition },
      ...s.extraInfo,
    ];
  });

  otherSpaces = computed(() => spaces.filter(s => s.slug !== this.space().slug));

  // Message box text: a general line until the visitor picks "Schedule a Tour" or "Ask a Question"
  private intent = signal<'general' | 'tour' | 'question'>('general');
  contactMessage = computed(() => {
    const name = this.space().name;
    switch (this.intent()) {
      case 'tour': return `I'd like to schedule a tour of ${name}.`;
      case 'question': return `I have a question about ${name}: `;
      default: return `I'm interested in ${name}.`;
    }
  });

  // Lightbox
  lightboxOpen = signal(false);
  currentIndex = signal(0);
  selectedMedia = computed(() => this.lightboxItems()[this.currentIndex()]);
  private lastFocused: HTMLElement | null = null;

  constructor() {
    // Search engines: describe this space + its breadcrumb trail as structured data
    effect(() => this.writeStructuredData(this.space()));

    // Close the lightbox when moving to another space
    effect(() => {
      this.slug();
      untracked(() => {
        if (this.lightboxOpen()) this.closeLightbox();
        this.intent.set('general');
      });
    });
  }

  private writeStructuredData(s: Space): void {
    const site = 'https://clubhousecenter.com';
    const url = `${site}/spaces/${s.slug}`;
    const a = contactInfo.address;
    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'RealEstateListing',
          name: `${s.name} – ${s.use} Space for Lease at Clubhouse Center`,
          description: s.summary,
          url,
          image: site + encodeURI(s.cover),
          about: {
            '@type': 'Place',
            name: `${s.name}, Clubhouse Center`,
            address: {
              '@type': 'PostalAddress',
              streetAddress: a.street,
              addressLocality: a.city,
              addressRegion: a.state,
              postalCode: a.zip,
              addressCountry: 'US',
            },
          },
          offeredBy: {
            '@type': 'Organization',
            name: contactInfo.businessName,
            telephone: contactInfo.phone,
            email: contactInfo.email,
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
            { '@type': 'ListItem', position: 2, name: 'Available Spaces', item: `${site}/spaces` },
            { '@type': 'ListItem', position: 3, name: s.name, item: url },
          ],
        },
      ],
    };

    let script = this.document.getElementById('space-jsonld');
    if (!script) {
      script = this.document.createElement('script');
      script.id = 'space-jsonld';
      script.setAttribute('type', 'application/ld+json');
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }

  ngOnDestroy(): void {
    // Leaving the space pages: drop the space's structured data
    this.document.getElementById('space-jsonld')?.remove();
  }

  private toMedia(list: [string, string][]): MediaItem[] {
    return list.map(([file, title]) => ({
      type: file.toLowerCase().endsWith('.mp4') ? 'video' : 'image',
      url: spaceMediaUrl(this.space(), file),
      title,
    }));
  }

  scheduleTour(): void {
    this.intent.set('tour');
    this.scrollToContact('name');
  }

  askQuestion(): void {
    this.intent.set('question');
    this.scrollToContact('message');
  }

  // Scroll down to the form and put the cursor in a field (end of the text for the message box)
  private scrollToContact(fieldId: string): void {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      const field = document.getElementById(fieldId) as HTMLInputElement | HTMLTextAreaElement | null;
      if (!field) return;
      field.focus({ preventScroll: true });
      const end = field.value.length;
      field.setSelectionRange?.(end, end);
    }, 450);
  }

  openLightbox(index: number): void {
    this.lastFocused = document.activeElement as HTMLElement;
    this.currentIndex.set(index);
    this.lightboxOpen.set(true);
    document.body.style.overflow = 'hidden';
    setTimeout(() => (document.querySelector('.lightbox-close') as HTMLElement)?.focus(), 0);
  }

  openFloorPlan(index: number): void {
    this.openLightbox(this.gallery().length + index);
  }

  closeLightbox(): void {
    this.lightboxOpen.set(false);
    document.body.style.overflow = '';
    this.lastFocused?.focus();
  }

  nextMedia(): void {
    const n = this.lightboxItems().length;
    this.currentIndex.set((this.currentIndex() + 1) % n);
  }

  previousMedia(): void {
    const n = this.lightboxItems().length;
    this.currentIndex.set((this.currentIndex() - 1 + n) % n);
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    if (!this.lightboxOpen()) return;
    if (event.key === 'ArrowRight') this.nextMedia();
    else if (event.key === 'ArrowLeft') this.previousMedia();
    else if (event.key === 'Escape') this.closeLightbox();
  }
}
