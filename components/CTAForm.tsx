"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    fd?: {
      q?: unknown[];
      (...args: unknown[]): void;
    };
    FlodeskObject?: string;
  }
}

const formHtml = `
<div class="ff-6a1936c37f1caafa9c5827d6" data-ff-el="root" data-ff-version="3" data-ff-type="inline" data-ff-name="inlineNoImage" data-ff-stage="default">
  <!--tpl {% block config %} tpl-->
  <div data-ff-el="config" data-ff-config="eyJ0cmlnZ2VyIjp7Im1vZGUiOiJpbW1lZGlhdGVseSIsInZhbHVlIjowfSwib25TdWNjZXNzIjp7Im1vZGUiOiJtZXNzYWdlIiwibWVzc2FnZSI6IjxkaXYgZGF0YS1wYXJhZ3JhcGg9XCJ0cnVlXCI+R290IGl0ISBDaGVjayB5b3VyIGluYm94IGZvciBhbiBlbWFpbCB0byBjb25maXJtIHlvdXIgc3Vic2NyaXB0aW9uLjwvZGl2PiIsInJlZGlyZWN0VXJsIjoiIn0sImNvaSI6dHJ1ZSwic2hvd0ZvclJldHVyblZpc2l0b3JzIjp0cnVlLCJub3RpZmljYXRpb24iOmZhbHNlLCJnZHByIjp7ImFjY2VwdHNNYXJrZXRpbmciOmZhbHNlLCJwcml2YWN5UG9saWN5Ijp7ImVuYWJsZWQiOmZhbHNlLCJtYW5kYXRvcnkiOmZhbHNlfX0sInRyYWNraW5nQ29uZmlnIjp7Im1ldGFQaXhlbElkIjoiIiwiY29va2llQmFubmVyRW5hYmxlZCI6ZmFsc2UsImdvb2dsZUFuYWx5dGljc0lkIjoiIn19" style="display: none"></div>
  <!--tpl {% endblock %} tpl-->
  <form class="ff-6a1936c37f1caafa9c5827d6__form custom-flodesk-form" action="https://form.flodesk.com/forms/6a1936c37f1caafa9c5827d6/submit" method="post" data-ff-el="form">
    <div class="custom-flodesk-fields fd-form-content" data-ff-el="content">
      <!--tpl {% block fields %} tpl-->
      <div class="custom-flodesk-grid" data-ff-el="fields">
        <div class="custom-flodesk-field fd-form-group">
          <label for="ff-6a1936c37f1caafa9c5827d6-email" class="custom-flodesk-label">Full Name <span>*</span></label>
          <input id="ff-6a1936c37f1caafa9c5827d6-email" class="custom-flodesk-control fd-form-control" type="text" maxlength="255" name="email" placeholder="Enter your full name" data-ff-tab="email::fields." required />
        </div>

        <div class="custom-flodesk-field fd-form-group">
          <label for="ff-6a1936c37f1caafa9c5827d6-Ghvab8owGA" class="custom-flodesk-label">Email <span>*</span></label>
          <input id="ff-6a1936c37f1caafa9c5827d6-Ghvab8owGA" class="custom-flodesk-control fd-form-control" type="text" maxlength="255" name="fields." placeholder="Enter your active email" data-ff-tab="fields.:email:fields." required />
        </div>

        <div class="custom-flodesk-field fd-form-group">
          <label for="ff-6a1936c37f1caafa9c5827d6-xLp5B2LRy4" class="custom-flodesk-label">WhatsApp Number <span>*</span></label>
          <input id="ff-6a1936c37f1caafa9c5827d6-xLp5B2LRy4" class="custom-flodesk-control fd-form-control" type="text" maxlength="255" name="fields." placeholder="Enter your WhatsApp number" data-ff-tab="fields.:email:fields." required />
        </div>

        <div class="custom-flodesk-field fd-form-group">
          <label for="ff-6a1936c37f1caafa9c5827d6-KoCaZUC3rs" class="custom-flodesk-label">Business Name <span>*</span></label>
          <input id="ff-6a1936c37f1caafa9c5827d6-KoCaZUC3rs" class="custom-flodesk-control fd-form-control" type="text" maxlength="255" name="fields." placeholder="Enter your business name" data-ff-tab="fields.:email:fields." required />
        </div>

        <div class="custom-flodesk-field custom-flodesk-wide fd-form-group">
          <label for="ff-6a1936c37f1caafa9c5827d6-3SvPleJHkO" class="custom-flodesk-label">Website or Facebook Page Link <span>*</span></label>
          <input id="ff-6a1936c37f1caafa9c5827d6-3SvPleJHkO" class="custom-flodesk-control fd-form-control" type="text" maxlength="255" name="fields." placeholder="https://yourwebsite.com" data-ff-tab="fields.:email:fields." required />
        </div>
      </div>

      <input type="text" maxlength="255" name="confirm_email_address" style="display: none" />
      <!--tpl {% endblock %} tpl-->

      <p class="custom-flodesk-trust">We respect your privacy. No spam.</p>

      <div class="custom-flodesk-footer" data-ff-el="footer">
        <button type="submit" class="custom-flodesk-button fd-btn" data-ff-el="submit" data-ff-tab="submit">
          <div><span data-draw-element="editable">Submit & Book My Free Call</span></div>
        </button>
      </div>

      <!--tpl {% if var.Config.Gdpr.PrivacyPolicy.Enabled and var.Config.AcceptsMarketing == false and var.Config.Gdpr.PrivacyPolicy.Mandatory == false %} tpl-->
      <!--tpl {% endif %} tpl-->
    </div>
    <div class="custom-flodesk-success fd-form-success" data-ff-el="success">
      <div class="custom-flodesk-success-message">
        <div>
          <div>
            <div data-paragraph="true">Got it! Check your inbox for an email to confirm your subscription.</div>
          </div>
        </div>
      </div>
    </div>
    <div class="custom-flodesk-error fd-form-error" data-ff-el="error"></div>
  </form>
</div>
`;

export default function CTAForm() {
  const router = useRouter();
  const redirectStarted = useRef(false);

  useEffect(() => {
    const fontId = "flodesk-sans-css";
    if (!document.getElementById(fontId)) {
      const preload = document.createElement("link");
      preload.rel = "preload";
      preload.href = "https://assets.flodesk.com/flodesk-sans.css";
      preload.as = "style";
      document.head.appendChild(preload);

      const stylesheet = document.createElement("link");
      stylesheet.id = fontId;
      stylesheet.rel = "stylesheet";
      stylesheet.href = "https://assets.flodesk.com/flodesk-sans.css";
      document.head.appendChild(stylesheet);
    }

    window.FlodeskObject = "fd";
    window.fd =
      window.fd ||
      function flodeskQueue(...args: unknown[]) {
        (window.fd!.q = window.fd!.q || []).push(args);
      };

    const version = `?v=${Math.floor(new Date().getTime() / (120 * 1000)) * 60}`;
    const scripts = [
      {
        id: "flodesk-universal-module",
        src: `https://assets.flodesk.com/universal.mjs${version}`,
        type: "module",
      },
      {
        id: "flodesk-universal-nomodule",
        src: `https://assets.flodesk.com/universal.js${version}`,
        noModule: true,
      },
    ];

    scripts.forEach((scriptConfig) => {
      if (document.getElementById(scriptConfig.id)) {
        return;
      }

      const script = document.createElement("script");
      script.id = scriptConfig.id;
      script.async = true;
      script.src = scriptConfig.src;
      if (scriptConfig.type) {
        script.type = scriptConfig.type;
      }
      if (scriptConfig.noModule) {
        script.noModule = true;
      }
      document.body.appendChild(script);
    });

    window.fd("form:handle", {
      formId: "6a1936c37f1caafa9c5827d6",
      rootEl: ".ff-6a1936c37f1caafa9c5827d6",
    });

    const root = document.querySelector(
      ".ff-6a1936c37f1caafa9c5827d6",
    ) as HTMLElement | null;

    if (!root) {
      return;
    }

    const redirectAfterSuccess = () => {
      if (redirectStarted.current || root.dataset.ffStage !== "success") {
        return;
      }

      redirectStarted.current = true;
      window.setTimeout(() => {
        router.push("/thanks");
      }, 1800);
    };

    const observer = new MutationObserver(redirectAfterSuccess);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-ff-stage"],
    });

    redirectAfterSuccess();

    return () => observer.disconnect();
  }, [router]);

  return (
    <section
      id="book-call"
      className="bg-brand-soft px-5 py-16 text-brand-ink sm:px-8 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div className="lg:sticky lg:top-8">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-brand-gold">
            Free Consultation
          </p>
          <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Book Your FREE 1:1 Consultation Call
          </h2>
          <p className="mt-6 text-lg leading-8 text-brand-charcoal">
            Fill up the form below and we will contact you with the next steps.
          </p>
        </div>

        <div
          className="flodesk-card rounded-lg border border-brand-line bg-white p-5 shadow-soft sm:p-8"
          dangerouslySetInnerHTML={{ __html: formHtml }}
        />
      </div>
    </section>
  );
}
