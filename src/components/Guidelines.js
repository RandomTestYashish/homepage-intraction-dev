import { el } from "../lib/dom.js";

/**
 * Build guidelines for New inventories V1, the Top Strip, shown on the right of the phone
 * on desktop. A 375 × 210 map of the banner, with each slot drawn where it sits, then the
 * specs and character limits. Positions are the strip's own (inventories.css), measured
 * from the top of the screen; character limits come from measuring the copy in Inter.
 */
export function StripGuidelines() {
  return el(`
    <aside class="guidelines guidelines--strip" aria-label="Top Strip guidelines">
      <p class="guidelines__eyebrow">New inventories · V1</p>
      <h2 class="guidelines__title">Top banner guidelines</h2>

      <div class="guidelines__map" role="img" aria-label="Banner layout, 375 by 210">
        <div class="gmap">
          <span class="gmap__zone gmap__zone--status">Status bar · 44</span>
          <span class="gmap__zone gmap__zone--sheet">Under the sheet · 60 · art only</span>
          <span class="gmap__box gmap__box--logo">Logo<br />80×39</span>
          <span class="gmap__box gmap__box--note">Note</span>
          <span class="gmap__box gmap__box--img">Image<br />110×125</span>
          <span class="gmap__box gmap__box--title">Title</span>
          <span class="gmap__box gmap__box--cta">CTA 101×36</span>
          <span class="gmap__pad gmap__pad--l"></span>
          <span class="gmap__pad gmap__pad--r"></span>
        </div>
        <p class="guidelines__dims"><span>375 w</span><span>210 h</span></p>
      </div>

      <dl class="guidelines__list">
        <div>
          <dt>Banner</dt>
          <dd>375 × 210 px, full width from the top of the screen (export @3x: 1125 × 630).
            Top 44 px sits behind the status bar and the bottom 60 px under the white sheet:
            keep both to background art only. Copy and CTA stay in the 106 px band between.
            16 px side padding.</dd>
        </div>
        <div>
          <dt>Title</dt>
          <dd>Inter Black Italic 18/22, white, 1 line.<br /><b>Max 15 characters</b> (138 px slot).</dd>
        </div>
        <div>
          <dt>Note</dt>
          <dd>Inter Medium 12/16, white, 2 lines.<br /><b>Max 16 characters a line, 32 in all.</b></dd>
        </div>
        <div>
          <dt>CTA</dt>
          <dd>101 × 36 px, radius 11, black fill, label Inter Medium 12.5/14 white.
            Padding 11 px top and bottom, 16 px left and right.<br /><b>Max 10 characters.</b></dd>
        </div>
        <div>
          <dt>Image container</dt>
          <dd>110 × 125 px, 123 px from the left, top at the status bar's edge. Transparent PNG,
            subject bottom-aligned; its lower 19 px tucks under the sheet.</dd>
        </div>
        <div>
          <dt>Logo</dt>
          <dd>80 × 39 px slot, 16 px from the left, 13 px below the status bar.</dd>
        </div>
      </dl>
    </aside>
  `);
}

/**
 * Build guidelines for New inventories V2, the Ticket tape: the strip at 0.768 scale with
 * its text running, a ruler of its zones under it, then the specs and character limits.
 * Sizes are the tape's own (inventories.css); limits come from measuring the copy in Inter.
 */
export function TickerGuidelines() {
  const item = `<span><b>Zakir Khan Live</b> • Airtel postpaid the advantage club • </span>`;
  return el(`
    <aside class="guidelines guidelines--ticker" aria-label="Ticket tape guidelines">
      <p class="guidelines__eyebrow">New inventories · V2</p>
      <h2 class="guidelines__title">Ticker strip guidelines</h2>

      <div class="guidelines__map" role="img" aria-label="Ticker strip layout, 375 by 34">
        <div class="tmap">
          <div class="tmap__view"><div class="tmap__track">${item.repeat(4)}</div></div>
          <span class="tmap__fade tmap__fade--l"></span>
          <span class="tmap__fade tmap__fade--r"></span>
          <span class="tmap__arrow">→</span>
        </div>
        <div class="tmap__ruler" aria-hidden="true">
          <span style="flex: 80">Fade 80</span>
          <span style="flex: 211" class="is-clear">Fully visible 211</span>
          <span style="flex: 48">Fade 48</span>
          <span style="flex: 36" class="is-arrow">Arrow 36</span>
        </div>
        <p class="guidelines__dims"><span>375 w</span><span>34 h</span></p>
      </div>

      <dl class="guidelines__list">
        <div>
          <dt>Strip</dt>
          <dd>375 × 34 px, white, under the header; it sticks to the top once the header has
            gone. Text area 339 px wide, stopping short of the arrow.</dd>
        </div>
        <div>
          <dt>Text</dt>
          <dd>Inter Medium 14/22, lead phrase Bold, coloured red #D40000 to gold #F4B60B across
            the screen. Fades out over 80 px on the left and 48 px on the right; about 211 px
            (~30 characters) is fully visible at once.</dd>
        </div>
        <div>
          <dt>Character limit</dt>
          <dd><b>Bold lead: max 20 characters.</b><br /><b>Whole message: max 60 characters</b>,
            counting the “ • ” separators. Today’s is 55.</dd>
        </div>
        <div>
          <dt>Animation</dt>
          <dd>Runs right to left in a loop, about 40 px a second: one pass of the message takes
            ~9 s. Stops for reduced motion.</dd>
        </div>
        <div>
          <dt>Right arrow</dt>
          <dd>Icon 20 × 20 px in a 28 px wide button, the strip’s full 34 px high, 8 px from the
            right edge. Tap area 46 × 46 px.</dd>
        </div>
      </dl>
    </aside>
  `);
}
