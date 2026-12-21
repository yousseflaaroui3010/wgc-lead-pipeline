(()=>{var N=`/* Compiled into the open shadow root (TD-1).

   FONT: @font-face does not apply inside a shadow root, so the widget cannot
   load Poppins itself. It asks for Poppins first and falls back to the system
   stack. On westromgroup.com (the pricing page this design targets) the theme
   already loads Poppins, so it resolves. On wgcassetguide.com it currently
   falls back -- PARKED: self-hosting Poppins woff2 + injecting @font-face into
   the host <head> is the same trick guarantees.js uses, and it belongs to the
   asset task, not this restyle. See BUILD-STATE.

   RED: the handoff specifies #e03b25. That is 4.36:1 on white, which FAILS
   WCAG AA for normal text and would fail it again as a background under white
   button text. #d63520 is 4.78:1 both ways and is visually indistinguishable.
   The handoff itself says to prefer a site token and note the discrepancy;
   this is that note. See DECISIONS 2026-08-07.

   RTL-ready: logical properties (margin-inline / inset-inline) instead of
   left/right. */

:host {
  all: initial;
  display: block;
  font-family: Poppins, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  color: var(--wgc-ink);
  line-height: 1.45;

  /* Brand tokens (Westrom pricing page). One red, used for both text and
     fills, so nothing on this widget needs a second one. */
  --wgc-red: #d63520;
  /* Text-only red: #d63520 is 4.17:1 on the #f1efeb band, below WCAG AA
     for 11.5px text (axe, 2026-11-11). #b42b18 is 5.54:1 there and 6.36:1 on
     white. Decorative bars/lines keep the brighter --wgc-red. */
  --wgc-red-text: #b42b18;
  --wgc-ink: #111111;
  --wgc-white: #ffffff;
  --wgc-section: #f2f1ee;
  --wgc-field: #f7f6f4;
  --wgc-border: #d6d3cd;
  --wgc-body: #5c5c5c;
  /* Handoff said #8a8a8a / #9a9a9a for small print and "(optional)". Both fail
     AA on white; #767676 is 4.54:1 and is the handoff's own recommendation. */
  --wgc-muted: #767676;
  --wgc-error: #b3261e;
  --wgc-on-dark: rgba(255, 255, 255, 0.82);
  --wgc-on-dark-muted: rgba(255, 255, 255, 0.62);
  --wgc-shadow: 0 14px 36px rgba(0, 0, 0, 0.12);
}

/* ---------------------------------------------------------------- *
 * Feature layout (data-layout="feature"): section heading + a black *
 * guarantee-recap column beside the form. Chrome lives OUTSIDE the  *
 * state container so it survives the loading/error/success swaps.   *
 * ---------------------------------------------------------------- */

.wgc-feature {
  box-sizing: border-box;
  background: var(--wgc-section);
  padding: 46px 34px 52px;
}

.wgc-feature *,
.wgc-feature *::before,
.wgc-feature *::after {
  box-sizing: border-box;
  font-family: inherit;
}

.wgc-sechead {
  max-width: 640px;
  margin: 0 auto 34px;
  text-align: center;
}

.wgc-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--wgc-red-text);
}

/* Decorative rules either side of the eyebrow text. */
.wgc-eyebrow::before,
.wgc-eyebrow::after {
  content: "";
  width: 26px;
  height: 2px;
  background: var(--wgc-red);
}

.wgc-sectitle {
  margin: 14px 0 0;
  font-size: 38px;
  line-height: 1.1;
  font-weight: 800;
  text-transform: uppercase;
  color: var(--wgc-ink);
}

.wgc-panel-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  /* The grey band goes full-bleed but the panel must not: this is an embed
     dropped into pages whose width we do not control, and an uncapped form
     column on a 1920px screen is unusable. 1000px is the handoff's own
     desktop canvas, so the proportions match the mockup at any host width. */
  max-width: 1000px;
  margin-inline: auto;
  background: var(--wgc-white);
  box-shadow: var(--wgc-shadow);
}

/* Guarantee recap: the bridge out of the Guarantees graphic above. */
.wgc-recap {
  position: relative;
  overflow: hidden;
  padding: 38px 32px;
  background: var(--wgc-ink);
  color: var(--wgc-white);
}

/* Diagonal corner cut, echoing the Guarantees artwork. Pure CSS, no asset. */
.wgc-recap::before {
  content: "";
  position: absolute;
  inset-block-start: 0;
  inset-inline-end: 0;
  width: 120px;
  height: 120px;
  background: linear-gradient(225deg, var(--wgc-red) 42%, transparent 42%);
}

.wgc-recap-title {
  position: relative;
  margin: 0;
  font-size: 23px;
  line-height: 1.2;
  font-weight: 800;
  text-transform: uppercase;
}

.wgc-recap-rule {
  width: 44px;
  height: 3px;
  margin-block: 18px 24px;
  background: var(--wgc-red);
}

.wgc-recap-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.wgc-recap-item {
  display: flex;
  gap: 14px;
  align-items: flex-start;
}

/* Decorative row marker. Was a 34px numbered circle indexing into the
   Guarantees graphic; that content is gone, so the numerals went with it. */
.wgc-recap-mark {
  flex: 0 0 auto;
  width: 16px;
  height: 3px;
  margin-block-start: 9px; /* sits on the first line's optical centre */
  background: var(--wgc-red);
}

.wgc-recap-text {
  padding-block-start: 6px;
  font-size: 13.5px;
  line-height: 1.45;
  color: var(--wgc-on-dark);
}

.wgc-recap-foot {
  margin: 28px 0 0;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--wgc-on-dark-muted);
}

/* Desktop: black column beside the form. Below this the recap collapses to a
   compact strip above the form, which is the same DOM order. */
@media (min-width: 1000px) {
  .wgc-panel-grid {
    grid-template-columns: 340px minmax(0, 1fr);
  }
}

@media (max-width: 999px) {
  .wgc-feature {
    padding: 30px 18px 34px;
  }

  .wgc-sechead {
    margin-block-end: 22px;
  }

  .wgc-eyebrow {
    font-size: 10px;
    gap: 8px;
  }

  .wgc-eyebrow::before,
  .wgc-eyebrow::after {
    width: 18px;
  }

  .wgc-sectitle {
    font-size: 27px;
  }

  .wgc-recap {
    padding: 20px 20px 18px;
  }

  .wgc-recap::before {
    width: 76px;
    height: 76px;
  }

  .wgc-recap-title {
    font-size: 15px;
    letter-spacing: 0.02em;
  }

  .wgc-recap-rule {
    width: 34px;
    margin-block: 12px 14px;
  }

  .wgc-recap-list {
    gap: 11px;
  }

  .wgc-recap-item {
    align-items: flex-start;
    gap: 11px;
  }

  .wgc-recap-mark {
    width: 12px;
    margin-block-start: 7px;
  }

  .wgc-recap-text {
    padding-block-start: 0;
    font-size: 12px;
    line-height: 1.35;
  }

  /* Dropped on narrow screens: the recap is a strip there, not a column. */
  .wgc-recap-foot {
    display: none;
  }
}

/* ---------------------------------------------------------------- *
 * The form card                                                     *
 * ---------------------------------------------------------------- */

.wgc-wrap {
  box-sizing: border-box;
  min-height: 520px; /* reserved height: no layout shift on load */
  max-width: 480px;
  padding: 20px;
  border: 1px solid var(--wgc-border);
  background: var(--wgc-white);
}

.wgc-wrap *,
.wgc-wrap *::before,
.wgc-wrap *::after {
  box-sizing: border-box;
  font-family: inherit;
}

/* Inside the feature panel the grid supplies the card chrome instead. */
.wgc-feature .wgc-wrap {
  max-width: none;
  border: 0;
  padding: 38px 36px 30px;
}

@media (max-width: 999px) {
  .wgc-feature .wgc-wrap {
    padding: 24px 20px 22px;
  }
}

.wgc-title {
  margin: 0 0 8px;
  font-size: 24px;
  font-weight: 800;
  text-transform: uppercase;
  line-height: 1.2;
}

.wgc-sub {
  margin: 0 0 26px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--wgc-body);
}

.wgc-field {
  margin-block-end: 22px;
}

.wgc-row {
  display: flex;
  gap: 20px;
}

.wgc-row .wgc-field {
  flex: 1 1 0;
  min-width: 0;
}

/* Below the tablet break the two property fields stack (handoff \xA72). */
@media (max-width: 767px) {
  .wgc-row {
    flex-direction: column;
    gap: 0;
  }
}

.wgc-label {
  display: block;
  margin-block-end: 7px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: var(--wgc-ink);
}

/* "(optional)" rides inside the uppercase label, so it opts back out. */
.wgc-optional {
  font-weight: 500;
  letter-spacing: 0;
  text-transform: none;
  color: var(--wgc-muted);
}

.wgc-input {
  width: 100%;
  height: 50px;
  padding: 0 14px;
  font-size: 16px; /* >=16px stops iOS Safari zoom-on-focus */
  color: var(--wgc-ink);
  background: var(--wgc-field);
  border: 0;
  border-block-end: 2px solid var(--wgc-border);
  border-radius: 0;
}

.wgc-input:focus {
  background: var(--wgc-white);
  border-block-end-color: var(--wgc-red);
}

.wgc-input:focus,
.wgc-check input:focus,
.wgc-seg-opt:focus,
.wgc-btn:focus,
.wgc-link:focus,
.wgc-launcher:focus {
  /* offset 2px puts the ring on the parent surface, never on the element's
     own fill, so one red ring stays >=3:1 on every background we use. */
  outline: 3px solid var(--wgc-red);
  outline-offset: 2px;
}

.wgc-input[aria-invalid="true"] {
  border-block-end-color: var(--wgc-error);
}

.wgc-err {
  display: block;
  margin-block-start: 6px;
  font-size: 12.5px;
  color: var(--wgc-error);
  min-height: 1em;
}

/* Segmented single-select (bedrooms) */
.wgc-seg {
  display: flex;
  gap: 10px;
}

.wgc-seg-opt {
  flex: 1 1 0;
  min-height: 50px; /* touch target */
  padding: 10px 8px;
  font-size: 16px;
  font-weight: 700;
  color: var(--wgc-ink);
  background: var(--wgc-white);
  border: 1.5px solid var(--wgc-border);
  border-radius: 999px;
  cursor: pointer;
  transition: color 0.15s, background-color 0.15s, border-color 0.15s;
}

.wgc-seg-opt:hover {
  border-color: var(--wgc-red);
}

.wgc-seg-opt[aria-checked="true"] {
  color: var(--wgc-white);
  background: var(--wgc-red);
  border-color: var(--wgc-red);
}

@media (max-width: 767px) {
  .wgc-seg {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }
  /* "I am a": words, not digits, so two per row on a phone. */
  .wgc-seg[data-seg="lead_type"] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.wgc-check {
  display: flex;
  gap: 11px;
  align-items: flex-start;
  margin-block: 22px 0;
}

.wgc-check input {
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  margin-block-start: 2px;
  accent-color: var(--wgc-red);
}

.wgc-check label {
  font-size: 13px;
  line-height: 1.55;
  color: var(--wgc-body);
}

/* Email reveal: shown only after the consent box is checked. Explicit
   display rule so the \`hidden\` attribute is honored inside the shadow root. */
.wgc-reveal {
  margin-block-start: 18px;
}

.wgc-reveal[hidden] {
  display: none;
}

.wgc-btn {
  display: block;
  width: 100%;
  min-height: 56px;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--wgc-white);
  background: var(--wgc-ink);
  border: 0;
  border-radius: 0;
  cursor: pointer;
  margin-block-start: 20px;
  transition: background-color 0.15s;
}

.wgc-btn:hover {
  background: var(--wgc-red);
}

.wgc-btn[disabled] {
  background: var(--wgc-ink);
  opacity: 0.6;
  cursor: default;
}

@media (prefers-reduced-motion: reduce) {
  .wgc-seg-opt,
  .wgc-btn {
    transition: none;
  }
}

.wgc-fineprint {
  margin: 10px 0 0;
  font-size: 12px;
  color: var(--wgc-muted);
  text-align: center;
}

.wgc-privacy {
  display: block;
  margin-block-start: 14px;
  font-size: 12px;
  text-align: center;
}

.wgc-link {
  color: var(--wgc-muted);
}

.wgc-status {
  margin: 0 0 12px;
  font-size: 14px;
}

.wgc-status[data-kind="error"] {
  color: var(--wgc-error);
}

/* Success / result states */
.wgc-panel {
  min-height: 460px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
}

.wgc-result {
  justify-content: flex-start;
  padding-block-start: 8px;
}

/* The estimate itself: kicker + range in a red-edged block (handoff \xA71). */
.wgc-range-block {
  padding: 18px 22px;
  background: var(--wgc-field);
  border-inline-start: 4px solid var(--wgc-red);
}

.wgc-range-kicker {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--wgc-muted);
}

.wgc-range {
  margin: 4px 0 0;
  font-size: 30px;
  font-weight: 800;
  line-height: 1.1;
  color: var(--wgc-ink);
}

.wgc-range-unit {
  font-size: 16px;
  font-weight: 600;
  color: var(--wgc-body);
}

/* UNVERIFIED COPY: exact wording is an open question for Jon (see the
   T-brand-restyle-estimator handover). Shipping a range with no disclaimer at
   all is the worse option, so this neutral line stands in until he answers. */
.wgc-disclaimer {
  margin: 10px 0 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--wgc-muted);
}

.wgc-comps-heading {
  margin: 16px 0 4px;
  font-weight: 700;
  font-size: 11px;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: var(--wgc-ink);
}

/* Out-of-area basis line ("Estimate based on N active rentals in {zip}")
   shown in place of comps when the number comes from RentCast market stats. */
.wgc-basis {
  margin: 10px 0 0;
  font-size: 13px;
  color: var(--wgc-body);
}

.wgc-comps {
  list-style: none;
  margin: 0 0 8px;
  padding: 0;
  text-align: start;
}

.wgc-comp {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 0;
  border-block-end: 1px solid #ececec;
  font-size: 13px;
}

.wgc-comp-rent {
  font-weight: 700;
  white-space: nowrap;
}

.wgc-ebook-note {
  margin-block-start: 12px;
  color: #1a7a3c;
  font-weight: 600;
}

.wgc-thanks {
  margin-block-start: 8px;
}

/* Honeypot: visually removed but still in the DOM for naive bots.
   display:none is deliberately avoided (some bots skip hidden fields). */
.wgc-hp {
  position: absolute !important;
  inset-inline-start: -9999px !important;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

/* ---------------------------------------------------------------- *
 * Popup/modal launch mode (data-mode="popup")                       *
 *                                                                   *
 * Retokenized 2026-08-07 onto the same ink/red pair as the form.    *
 * The previous navy/red-#b61710 chrome was approved on its own, but *
 * the dialog BODY renders the restyled form, so leaving it put two  *
 * different reds and two different darks on screen at once -- the   *
 * exact "two worlds" complaint this task exists to fix. The amber   *
 * "free guide" ribbon survives as the single accent; it carries     *
 * information the new palette has no equivalent for.                *
 * ---------------------------------------------------------------- */
.wgc-launcher {
  display: inline-block;
  padding: 14px 22px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--wgc-white);
  background: var(--wgc-red);
  border: 0;
  border-radius: 0;
  cursor: pointer;
}

.wgc-launcher:hover {
  background: var(--wgc-ink);
}

.wgc-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  overflow-y: auto;
  background: rgba(0, 0, 0, 0.55);
  /* opacity+visibility (not display) so the open transition is real and
     the closed overlay is still un-hit-testable and out of the a11y tree. */
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.18s ease, visibility 0s linear 0.18s;
}

.wgc-overlay.wgc-open {
  opacity: 1;
  visibility: visible;
  transition: opacity 0.18s ease, visibility 0s linear 0s;
}

@media (prefers-reduced-motion: reduce) {
  .wgc-overlay {
    transition: none;
  }
}

.wgc-modal {
  box-sizing: border-box;
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  overflow-y: auto;
  background: var(--wgc-white);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
}

.wgc-modal-header {
  position: sticky;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  background: var(--wgc-ink);
}

.wgc-modal-ribbon {
  font-size: 12px;
  font-weight: 700;
  color: #1a1200;
  background: #e8b04b;
  padding: 4px 10px;
  border-radius: 999px;
  white-space: nowrap;
}

.wgc-modal-close {
  flex: 0 0 auto;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  line-height: 1;
  color: var(--wgc-white);
  background: transparent;
  border: 0;
  cursor: pointer;
}

.wgc-modal-close:hover {
  background: rgba(255, 255, 255, 0.15);
}

.wgc-modal-close:focus {
  outline: 3px solid #e8b04b;
  outline-offset: 2px;
}

.wgc-modal-body {
  padding: 4px;
}

/* The reused wgc-wrap card loses its own border/background/sizing inside
   the modal -- the dialog panel supplies that chrome instead. */
.wgc-modal .wgc-wrap {
  border: 0;
  background: transparent;
  max-width: none;
  min-height: 0;
}
`;var re=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,ne=/^\d{5}$/,P=["2","3","4","5+"],T={name:{min:2,max:120},email:{max:254},sqft:{min:300,max:1e4},bedrooms:{options:P}};function ae(e){let t=String(e==null?"":e).trim();return t.length>T.email.max||!re.test(t)?null:t}function ie(e){let t=String(e==null?"":e).trim(),r=t.replace(/\D/g,"");return t.startsWith("+")&&!t.startsWith("+1")?null:t.startsWith("+")?r.length===11?"+"+r:null:r.length===10?"+1"+r:r.length===11&&r[0]==="1"?"+"+r:null}var oe=["owner","tenant","vendor","other"];function se(e){let t=String(e==null?"":e).trim().replace(/\s+/g," ");return t.length<T.name.min||t.length>T.name.max||!new RegExp("\\p{L}","u").test(t)||/[@<>]|https?:|www\./i.test(t)?null:t}function ce(e){let t=String(e==null?"":e).trim().toLowerCase();return oe.indexOf(t)!==-1?t:null}function le(e){let t=String(e==null?"":e).trim();return ne.test(t)?t:null}function de(e){let t=String(e==null?"":e).trim();if(t==="")return null;let r=Number(t);return!Number.isFinite(r)||!Number.isInteger(r)||r<T.sqft.min||r>T.sqft.max?null:r}function pe(e){let t=String(e==null?"":e).trim();return t===""?null:P.indexOf(t)!==-1?t:void 0}function R(e){let t={},r={};return r.zip=le(e.zip),r.zip===null&&(t.zip="Enter a 5-digit ZIP code."),r.sqft=de(e.sqft),r.sqft===null&&(t.sqft="Enter square footage between 300 and 10,000."),r.bedrooms=pe(e.bedrooms),r.bedrooms===void 0&&(t.bedrooms="Choose 2, 3, 4, or 5+."),r.ebook_opt_in=e.ebook_opt_in===!0,r.ebook_opt_in?(r.name=se(e.name),r.name===null&&(t.name="Enter your full name."),r.email=ae(e.email),r.email===null&&(t.email="Enter a valid email address."),r.phone=ie(e.phone),r.phone===null&&(t.phone="Enter a 10-digit US phone number."),r.lead_type=ce(e.lead_type),r.lead_type===null&&(t.lead_type="Choose owner, tenant, vendor or other.")):(r.name=null,r.email=null,r.phone=null,r.lead_type=null),Object.keys(t).length?{ok:!1,errors:t}:{ok:!0,data:r}}var ue="v4-email-or-call-2026-12-21",B="https://wgcassetguide.com/api/leads";function H(e,t){let r=new AbortController,a=setTimeout(function(){r.abort()},1e4),n=Object.assign({},t,{signal:r.signal});return fetch(e,n).finally(function(){clearTimeout(a)})}function M(e){let t=null,r=0;function a(){return H(e+"/token",{method:"GET"}).then(function(i){if(!i.ok)throw new Error("token fetch failed: "+i.status);return i.text()}).then(function(i){return t=i.trim(),r=Date.now(),t})}function n(){return t&&Date.now()-r<36e5?Promise.resolve(t):a().catch(function(){return t})}return{refresh:a,ensureFresh:n,get:function(){return t}}}function U(){if(typeof crypto.randomUUID=="function")return crypto.randomUUID();let e=crypto.getRandomValues(new Uint8Array(16));e[6]=e[6]&15|64,e[8]=e[8]&63|128;let t=Array.prototype.map.call(e,function(r){return(r+256).toString(16).slice(1)}).join("");return t.slice(0,8)+"-"+t.slice(8,12)+"-"+t.slice(12,16)+"-"+t.slice(16,20)+"-"+t.slice(20)}function j(e,t){var r=e.ebook_opt_in===!0&&!!e.email;return{submission_id:t.submissionId,name:r?e.name:"",email:r?e.email:"",phone:r?e.phone:"",lead_type:r?e.lead_type:null,zip:e.zip,sqft:e.sqft,bedrooms:e.bedrooms==null?null:e.bedrooms,ebook_opt_in:r,consent:r?{explicit:!0,text_version:ue,ts:new Date().toISOString()}:null}}function G(e,t,r){let a=Object.assign({},t,{token:r.token||"",fax:r.honeypot||"",fill_ms:r.fillMs});return r.turnstile&&(a.turnstile=r.turnstile),H(e+"/lead",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}).then(function(n){if(!n.ok)throw new Error("submit failed: "+n.status);return n.json().catch(function(){return{}})})}var q=null;function W(e,t){return q||(q=new Promise(function(r,a){if(window.turnstile)return r(window.turnstile);var n=document.createElement("script");n.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",n.async=!0,n.onload=function(){window.turnstile?r(window.turnstile):a(new Error("turnstile"))},n.onerror=function(){q=null,a(new Error("turnstile"))},document.head.appendChild(n)})),q.then(function(r){return new Promise(function(a,n){var i=document.createElement("div");t.insertAdjacentElement("afterend",i);var c,u=setTimeout(function(){v(n,new Error("turnstile timeout"))},3e4);function v(h,k){clearTimeout(u);try{r.remove(c)}catch(y){}i.remove(),h(k)}c=r.render(i,{sitekey:e,action:"lead",appearance:"interaction-only",callback:function(h){v(a,h)},"error-callback":function(){v(n,new Error("turnstile"))}})})})}var p={formTitle:"Free Rent Estimate",formSub:"Enter your property details for an instant estimated rent range. No email required.",bedroomsLabel:"Bedrooms",optionalSuffix:"(optional)",submitLabel:"Get My Estimate",calculating:"Calculating\u2026",submitting:"Getting your estimate\u2026",fixFields:"Please fix the highlighted fields.",estimateKicker:"Estimated monthly rent",estimateDisclaimer:"This is an estimate based on comparable properties in your area. It is not an offer or a formal appraisal.",ebookLabel:'Send me the free guide "How To Hire The Best Property Manager." I agree Westrom Group may email or call me about my property.',roleLabel:"I am a",ebookSent:"Your free guide is on its way to your inbox.",receivedTitle:"Request received",receivedBody:"A Westrom specialist will review your property and follow up shortly.",noEstimateTitle:"Estimate not available yet",noEstimateBody:"We could not generate an instant estimate for that ZIP right now. For a full, human-prepared analysis, check the free-guide box and our team will help.",estimateTitle:"Your estimated rent range",compsHeading:"Recent nearby rentals",cta:"Get a free expert review",thanksTitle:"You are all set",thanksBody:"A Westrom specialist will review your property and follow up with a human-prepared analysis."};function s(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ge(e){return e&&typeof e=="object"&&e.estimate?"estimate":"received"}function O(e){let t=Number(e);return Number.isFinite(t)?"$"+Math.round(t).toLocaleString("en-US"):""}function K(e){return e&&e.ebookOptIn?'<p class="wgc-sub wgc-ebook-note">'+s(p.ebookSent)+"</p>":""}function fe(e){let t=[];e.zip!=null&&e.zip!==""&&t.push("ZIP "+s(e.zip)),e.beds!=null&&e.beds!==""&&t.push(s(e.beds)+" bd"),e.sqft!=null&&e.sqft!==""&&t.push(Number(e.sqft).toLocaleString("en-US")+" sqft"),e.ago_days!=null&&e.ago_days!==""&&t.push(s(e.ago_days)+" days ago");let r=O(e.rent);return'<li class="wgc-comp"><span class="wgc-comp-meta">'+t.join(" &middot; ")+"</span>"+(r?'<span class="wgc-comp-rent">'+r+"/mo</span>":"")+"</li>"}function me(e){let t=!!(e&&e.ebookOptIn),r=t?p.receivedTitle:p.noEstimateTitle,a=t?p.receivedBody:p.noEstimateBody;return'<div class="wgc-panel" role="status" aria-live="assertive"><h2 class="wgc-title" id="wgc-dyn-title">'+s(r)+'</h2><p class="wgc-sub">'+s(a)+"</p>"+K(e)+"</div>"}function we(e,t){let r=Array.isArray(e.comps)?e.comps.slice(0,3):[];if(r.length)return'<p class="wgc-sub wgc-comps-heading">'+s(p.compsHeading)+'</p><ul class="wgc-comps">'+r.map(fe).join("")+"</ul>";let a=e.meta||{},n=Number(a.listings);if(Number.isFinite(n)&&n>0){let i=a.zip||t&&t.zip||"",c=n===1?"active rental":"active rentals",u=i?" in "+i:"";return'<p class="wgc-sub wgc-basis">'+s("Estimate based on "+n.toLocaleString("en-US")+" "+c+u)+"</p>"}return""}function he(e,t){let r=O(e.low),a=O(e.high),n=r&&a?r+" &ndash; "+a:r||a||"",i=t&&t.ebookOptIn?'<button class="wgc-btn" type="button" id="wgc-cta">'+s(p.cta)+'</button><div class="wgc-thanks" id="wgc-thanks" hidden><h3 class="wgc-title">'+s(p.thanksTitle)+'</h3><p class="wgc-sub">'+s(p.thanksBody)+"</p></div>":"";return'<div class="wgc-panel wgc-result" role="status" aria-live="assertive"><h2 class="wgc-title" id="wgc-dyn-title">'+s(p.estimateTitle)+'</h2><div class="wgc-range-block"><p class="wgc-range-kicker">'+s(p.estimateKicker)+'</p><p class="wgc-range">'+n+'<span class="wgc-range-unit">/mo</span></p></div><p class="wgc-disclaimer">'+s(p.estimateDisclaimer)+"</p>"+we(e,t)+K(t)+i+"</div>"}function Y(e,t){return ge(e)==="estimate"?he(e.estimate||{},t):me(t)}var D={defaultLaunchLabel:"Get My Free Rental Analysis",ribbon:"Free guide included",close:"Close"},be="a[href], button, input, select, textarea, [tabindex]";function Z(e){var t=Array.prototype.slice.call(e.querySelectorAll(be));return t.filter(function(r){return!(r.hasAttribute("disabled")||r.getAttribute("type")==="hidden"||r.getAttribute("tabindex")==="-1")})}function xe(e,t,r){if(!e.length)return-1;var a=e.indexOf(t);return r?a<=0?e.length-1:a-1:a===-1||a===e.length-1?0:a+1}function V(e,t,r,a){var n=t.createElement("button");n.type="button",n.className="wgc-launcher",n.id="wgc-launcher",n.textContent=a||D.defaultLaunchLabel;var i=t.createElement("div");i.className="wgc-overlay",i.id="wgc-overlay";var c=t.createElement("div");c.className="wgc-modal",c.id="wgc-modal",c.setAttribute("role","dialog"),c.setAttribute("aria-modal","true"),c.setAttribute("aria-labelledby","wgc-dyn-title");var u=t.createElement("div");u.className="wgc-modal-header";var v=t.createElement("span");v.className="wgc-modal-ribbon",v.textContent=D.ribbon;var h=t.createElement("button");h.type="button",h.className="wgc-modal-close",h.id="wgc-modal-close",h.setAttribute("aria-label",D.close),h.textContent="\xD7";var k=t.createElement("div");k.className="wgc-modal-body",k.appendChild(r),u.appendChild(v),u.appendChild(h),c.appendChild(u),c.appendChild(k),i.appendChild(c);var y=!1,E=null,I="";function z(o){if(y){if(o.key==="Escape"||o.key==="Esc"){o.preventDefault(),d();return}if(o.key==="Tab"){o.preventDefault();var f=Z(c);if(!f.length)return;var m=xe(f,e.activeElement,o.shiftKey);f[m].focus()}}}function C(o){o.target===i&&d()}function S(){var o=Z(c);(o[0]||h).focus()}function l(){y||(y=!0,E=n,i.classList.add("wgc-open"),I=t.body.style.overflow,t.body.style.overflow="hidden",t.addEventListener("keydown",z),i.addEventListener("click",C),S())}function d(){y&&(y=!1,i.classList.remove("wgc-open"),t.body.style.overflow=I,t.removeEventListener("keydown",z),i.removeEventListener("click",C),E&&typeof E.focus=="function"&&E.focus())}function g(){y&&S()}return n.addEventListener("click",l),h.addEventListener("click",d),{launcher:n,overlay:i,dialog:c,open:l,close:d,refocusContent:g}}var A={eyebrow:"Now the numbers",title:"Start with what your property is worth",recapTitle:"Managing Fort Worth rentals since 1994",recap:["Family owned. Not a franchise, not a call centre.","Jon Westrom, the broker, is who you actually talk to.","Single-family homes across Fort Worth and DFW."],recapFoot:"The estimate is free and instant. What you do with it is up to you."};function ve(){return A.recap.map(function(e){return'<li class="wgc-recap-item"><span class="wgc-recap-mark" aria-hidden="true"></span><span class="wgc-recap-text">'+s(e)+"</span></li>"}).join("")}function $(e,t){var r=e.createElement("div");r.className="wgc-feature";var a=e.createElement("div");a.className="wgc-sechead",a.innerHTML='<span class="wgc-eyebrow">'+s(A.eyebrow)+'</span><h2 class="wgc-sectitle">'+s(A.title)+"</h2>";var n=e.createElement("div");n.className="wgc-panel-grid";var i=e.createElement("aside");return i.className="wgc-recap",i.innerHTML='<h3 class="wgc-recap-title">'+s(A.recapTitle)+'</h3><div class="wgc-recap-rule"></div><ul class="wgc-recap-list">'+ve()+'</ul><p class="wgc-recap-foot">'+s(A.recapFoot)+"</p>",n.appendChild(i),n.appendChild(t),r.appendChild(a),r.appendChild(n),r}var ye="wgc-analysis",ke=["2","3","4","5+"],Ee=[["owner","Owner"],["tenant","Tenant"],["vendor","Vendor"],["other","Other"]],_={zip:{name:"zip",label:"ZIP code",type:"text",required:!0,autocomplete:"postal-code",maxlength:5,inputmode:"numeric",placeholder:"e.g. 76052"},sqft:{name:"sqft",label:"Square footage",type:"text",required:!0,maxlength:6,inputmode:"numeric",placeholder:"approximate is fine"},email:{name:"email",label:"Email",type:"email",required:!1,autocomplete:"email",maxlength:254,placeholder:"you@email.com"},name:{name:"name",label:"Full name",type:"text",required:!1,autocomplete:"name",maxlength:120,placeholder:"First and last name"},phone:{name:"phone",label:"Phone",type:"tel",required:!1,autocomplete:"tel",maxlength:20,inputmode:"tel",placeholder:"(817) 555-0142"}},F=["name","email","phone"];function L(e){return'<div class="wgc-field"><label class="wgc-label" for="wgc-'+e.name+'">'+s(e.label)+'</label><input class="wgc-input" id="wgc-'+e.name+'" name="'+e.name+'" type="'+e.type+'" maxlength="'+e.maxlength+'"'+(e.inputmode?' inputmode="'+e.inputmode+'"':"")+(e.placeholder?' placeholder="'+s(e.placeholder)+'"':"")+(e.autocomplete?' autocomplete="'+e.autocomplete+'"':"")+(e.required?' required aria-required="true"':"")+' aria-describedby="wgc-err-'+e.name+'"><span class="wgc-err" id="wgc-err-'+e.name+'" aria-live="polite"></span></div>'}function ee(e,t,r,a){var n=r.map(function(i,c){return'<button type="button" class="wgc-seg-opt" role="radio" aria-checked="false" data-value="'+s(i[0])+'" tabindex="'+(c===0?"0":"-1")+'">'+s(i[1])+"</button>"}).join("");return'<div class="wgc-field"><span class="wgc-label" id="wgc-'+e+'-label">'+s(t)+(a?' <span class="wgc-optional">'+s(p.optionalSuffix)+"</span>":"")+'</span><div class="wgc-seg" data-seg="'+e+'" role="radiogroup" aria-labelledby="wgc-'+e+'-label" aria-describedby="wgc-err-'+e+'"'+(a?"":' aria-required="true"')+">"+n+'</div><span class="wgc-err" id="wgc-err-'+e+'" aria-live="polite"></span></div>'}function Se(){return ee("bedrooms",p.bedroomsLabel,ke.map(function(e){return[e,e]}),!0)}function Te(e){var t='<div class="wgc-row">'+L(_.zip)+L(_.sqft)+"</div>"+Se();return'<div class="wgc-wrap"><h2 class="wgc-title" id="wgc-dyn-title">'+s(p.formTitle)+'</h2><p class="wgc-sub">'+s(p.formSub)+'</p><p class="wgc-status" id="wgc-status" role="status" aria-live="polite"></p><form id="wgc-form" novalidate>'+t+'<div class="wgc-check"><input type="checkbox" id="wgc-ebook" name="ebook_opt_in" aria-controls="wgc-ebook-reveal" aria-expanded="false"><label for="wgc-ebook">'+s(p.ebookLabel)+'</label></div><div class="wgc-reveal" id="wgc-ebook-reveal" hidden>'+L(_.name)+'<div class="wgc-row">'+L(_.email)+L(_.phone)+"</div>"+ee("lead_type",p.roleLabel,Ee,!1)+'</div><div class="wgc-hp" aria-hidden="true"><label for="wgc-fax">Fax number</label><input id="wgc-fax" name="fax" type="text" tabindex="-1" autocomplete="off"></div><button class="wgc-btn" type="submit" id="wgc-submit">'+s(p.submitLabel)+'</button><a class="wgc-privacy wgc-link" href="'+s(e.privacyUrl)+'" target="_blank" rel="noopener">Privacy Policy</a></form></div>'}function Ae(e){return'<div class="wgc-wrap"><div class="wgc-panel" role="alert" aria-live="assertive"><h2 class="wgc-title" id="wgc-dyn-title">Something went wrong</h2><p class="wgc-sub">Your request was not sent. Please try again, or use our <a class="wgc-link" href="'+s(e.fallbackUrl)+'">rental analysis page</a>.</p><button class="wgc-btn" id="wgc-retry" type="button">Try again</button></div></div>'}function _e(e){var t=e.getAttribute("data-endpoint")||B,r=(e.getAttribute("data-mode")||"inline").toLowerCase(),a=(e.getAttribute("data-layout")||"compact").toLowerCase();return{endpoint:t.replace(/\/+$/,""),source:e.getAttribute("data-source")||"Website - wgcassetguide",privacyUrl:e.getAttribute("data-privacy-url")||"https://wgcassetguide.com/privacy",fallbackUrl:e.getAttribute("data-fallback-url")||"https://wgcassetguide.com/analysis",turnstileSiteKey:e.getAttribute("data-turnstile-sitekey")||"",mode:r==="popup"?"popup":"inline",layout:a==="feature"?"feature":"compact",launchLabel:e.getAttribute("data-launch-label")||null}}function Le(e,t,r){var a={source:t.source,submission_id:r};e.dispatchEvent(new CustomEvent("wgc-lead-submitted",{bubbles:!0,composed:!0,detail:a})),window.dispatchEvent(new CustomEvent("wgc-lead-submitted",{detail:a})),Array.isArray(window.dataLayer)&&window.dataLayer.push({event:"wgc_lead_submitted",source:t.source,submission_id:r})}function J(e,t){var r=null;["zip","sqft","bedrooms","name","email","phone","lead_type"].forEach(function(a){var n=e.querySelector('[name="'+a+'"]'),i=e.querySelector('[data-seg="'+a+'"]'),c=e.getElementById("wgc-err-"+a),u=t[a]||"";c&&(c.textContent=u),n&&n.setAttribute("aria-invalid",u?"true":"false"),i&&i.setAttribute("aria-invalid",u?"true":"false"),u&&!r&&(r=n||i&&i.querySelector("[data-value]"))}),r&&typeof r.focus=="function"&&r.focus()}function X(e){if(!e)return;var t=_e(e),r=document.getElementById(ye);if(!r||r.shadowRoot)return;var a=Date.now(),n=r.attachShadow({mode:"open"}),i=document.createElement("style");i.textContent=N;var c=document.createElement("div");if(n.appendChild(i),t.mode==="popup"){var u=V(n,document,c,t.launchLabel);n.appendChild(u.launcher),n.appendChild(u.overlay)}else t.layout==="feature"?n.appendChild($(document,c)):n.appendChild(c);var v=M(t.endpoint);v.refresh().catch(function(){});var h=null,k={bedrooms:"",lead_type:""},y=!1;function E(l,d){var g=l.querySelector('[data-seg="'+d+'"]');if(!g)return;var o=Array.prototype.slice.call(g.querySelectorAll("[data-value]"));function f(m){k[d]=m.getAttribute("data-value"),o.forEach(function(w){var b=w===m;w.setAttribute("aria-checked",b?"true":"false"),w.setAttribute("tabindex",b?"0":"-1")})}o.forEach(function(m,w){m.addEventListener("click",function(){f(m),m.focus()}),m.addEventListener("keydown",function(b){var x=-1;if(b.key==="ArrowRight"||b.key==="ArrowDown")x=(w+1)%o.length;else if(b.key==="ArrowLeft"||b.key==="ArrowUp")x=(w-1+o.length)%o.length;else if(b.key==="Home")x=0;else if(b.key==="End")x=o.length-1;else if(b.key===" "||b.key==="Enter"){b.preventDefault(),f(m);return}x>=0&&(b.preventDefault(),f(o[x]),o[x].focus())})})}function I(l){function d(o){var f=l.querySelector('[name="'+o+'"]');return f?f.value:""}var g=l.querySelector("#wgc-ebook");return{zip:d("zip"),sqft:d("sqft"),bedrooms:k.bedrooms,name:d("name"),email:d("email"),phone:d("phone"),lead_type:k.lead_type,ebook_opt_in:!!(g&&g.checked)}}function z(l){var d=l.querySelector("#wgc-ebook"),g=l.querySelector("#wgc-ebook-reveal");!d||!g||d.addEventListener("change",function(){var o=d.checked;if(o?g.removeAttribute("hidden"):g.setAttribute("hidden",""),d.setAttribute("aria-expanded",o?"true":"false"),F.forEach(function(m){var w=l.querySelector('[name="'+m+'"]');w&&(w.setAttribute("aria-required",o?"true":"false"),o||(w.value="",w.setAttribute("aria-invalid","false")))}),o){var f=l.querySelector('[name="'+F[0]+'"]');f&&f.focus();return}k.lead_type="",Array.prototype.forEach.call(l.querySelectorAll('[data-seg="lead_type"] [data-value]'),function(m,w){m.setAttribute("aria-checked","false"),m.setAttribute("tabindex",w===0?"0":"-1")}),F.concat(["lead_type"]).forEach(function(m){var w=l.querySelector("#wgc-err-"+m);w&&(w.textContent="")})})}function C(l,d){c.innerHTML='<div class="wgc-wrap">'+Y(l,d)+"</div>";var g=n.getElementById("wgc-cta");g&&g.addEventListener("click",function(){var o=n.getElementById("wgc-thanks");o&&o.removeAttribute("hidden"),g.setAttribute("hidden",""),o&&o.focus()}),u&&u.refocusContent()}function S(){c.innerHTML=Te(t);var l=n.getElementById("wgc-form"),d=n.getElementById("wgc-submit"),g=n.getElementById("wgc-status");E(l,"bedrooms"),E(l,"lead_type"),z(l),l.addEventListener("focusin",function(){v.ensureFresh()}),l.addEventListener("submit",function(o){if(o.preventDefault(),!y){var f=R(I(l));if(!f.ok){J(n,f.errors),g.textContent=p.fixFields,g.setAttribute("data-kind","error");return}J(n,{});var m=f.data.ebook_opt_in===!0&&!!f.data.email;h||(h=U());var w=j(f.data,{submissionId:h}),b={token:v.get()||"",honeypot:n.getElementById("wgc-fax").value,fillMs:Date.now()-a};y=!0,d.disabled=!0,d.textContent=p.calculating,g.removeAttribute("data-kind"),g.textContent=p.submitting,v.ensureFresh().then(function(x){return b.token=x||"",t.turnstileSiteKey?W(t.turnstileSiteKey,r):""}).then(function(x){return x&&(b.turnstile=x),G(t.endpoint,w,b)}).then(function(x){v.refresh().catch(function(){}),C(x,{ebookOptIn:m,zip:f.data.zip}),m&&Le(r,t,h)}).catch(function(){y=!1,c.innerHTML=Ae(t),u&&u.refocusContent();var x=n.getElementById("wgc-retry");x&&x.addEventListener("click",function(){y=!1,S(),u&&u.refocusContent()})})}})}S()}var Q=document.currentScript;document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){X(Q)}):X(Q);})();
