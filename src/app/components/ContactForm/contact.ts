import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  ViewChild,
  Inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LucideIconsModule } from '../../lucide.module';
import { contactInfo } from '../../data/info';

declare global {
  interface Window {
    turnstile?: {
      render: (container: string | HTMLElement, options: object) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const TURNSTILE_SITE_KEY = '0x4AAAAAADCoO1rXWiAtGRJ2';
const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

// Loads the Turnstile script once per visit; every form waits on the same promise
let turnstileReady: Promise<void> | null = null;
function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (!turnstileReady) {
    turnstileReady = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = TURNSTILE_SCRIPT;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        turnstileReady = null; // allow a retry on the next form
        reject(new Error('Turnstile failed to load'));
      };
      document.head.appendChild(script);
    });
  }
  return turnstileReady;
}

@Component({
  selector: 'component-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, LucideIconsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css'],
})
export class ContactComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() asPage = false; // true on the Contact page, where the title is shown in the page banner
  @Input() presetMessage = ''; // starting text for the message box, e.g. "I'm interested in Suite J."
  @Input() space = ''; // on a space page: sent to Basin as a hidden "space" field (left out entirely when empty)
  @ViewChild('turnstileBox') turnstileBox?: ElementRef<HTMLElement>;

  contact = contactInfo;
  contactForm: FormGroup;
  private turnstileVerified = signal(false);
  private widgetId: string | null = null;
  private destroyed = false;

  constructor(
    private fb: FormBuilder,
    @Inject(PLATFORM_ID) private platformId: object,
  ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      company: [''],
      message: ['', Validators.required],
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    // Fill in the message box unless the visitor has already typed in it
    const message = this.contactForm.get('message');
    if (changes['presetMessage'] && message && !message.dirty) {
      message.setValue(this.presetMessage);
    }
  }

  // Render the spam check into this form's own box. Doing it here (not via the script's
  // auto-scan) means it also works when the visitor moves between pages with a form.
  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    loadTurnstile()
      .then(() => {
        const box = this.turnstileBox?.nativeElement;
        if (this.destroyed || !box || !window.turnstile) return;
        this.widgetId = window.turnstile.render(box, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: 'light',
          callback: () => this.turnstileVerified.set(true),
          // The check times out after a few minutes on an idle page: block sending until it re-checks
          'expired-callback': () => this.turnstileVerified.set(false),
          'error-callback': () => this.turnstileVerified.set(false),
        });
      })
      .catch(() => this.turnstileVerified.set(false));
  }

  ngOnDestroy() {
    this.destroyed = true;
    if (this.widgetId && window.turnstile) {
      window.turnstile.remove(this.widgetId);
    }
  }

  get isFormValid() {
    return this.contactForm.valid && this.turnstileVerified();
  }

  getFieldError(fieldName: string): string | null {
    const control = this.contactForm.get(fieldName);
    if (!control || !control.invalid || !control.touched) return null;

    if (control.hasError('required')) return 'This field is required.';
    if (control.hasError('email')) return 'Please enter a valid email address.';
    return 'Invalid value.';
  }

  onSubmit(event: Event) {
    if (!this.isFormValid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    (event.target as HTMLFormElement).submit();
  }
}
