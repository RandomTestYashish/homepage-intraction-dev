import { asset, el } from "../lib/dom.js";
import { loadLottie } from "../lib/lottie.js";

/**
 * Build guidelines for New inventories V1, the Top Strip, shown on the right of the phone
 * on desktop. The layout is free: only the canvas and the title, note and CTA sizes are
 * fixed (the strip's own, inventories.css). The three are drawn at true size, the canvas
 * at 0.768 scale with the parts the app covers. Events and launches only.
 */
export function StripGuidelines() {
  return el(`
    <aside class="guidelines guidelines--strip" aria-label="Top Strip guidelines">
      <p class="guidelines__eyebrow">New inventories · V1</p>
      <h2 class="guidelines__title">Top banner guidelines</h2>

      <div class="guidelines__map" role="img" aria-label="The title, note and CTA at their fixed sizes">
        <div class="fmap">
          <span class="fmap__title">Zakir Khan Live</span><span class="fmap__size">Title · 18/22</span>
          <span class="fmap__note">Exclusive Show.<br />Limited seats.</span><span class="fmap__size">Note · 12/16</span>
          <span class="fmap__cta">Know More</span><span class="fmap__size">CTA · 101 × 36</span>
        </div>
      </div>

      <div class="guidelines__map" role="img" aria-label="Banner canvas, 375 by 210">
        <div class="cmap">
          <span class="cmap__status">Behind the status bar · 44</span>
          <span class="cmap__art">Visible area · 106</span>
          <span class="cmap__sheet">Under the bottom sheet · 60</span>
        </div>
        <p class="guidelines__dims"><span>375 w</span><span>210 h</span></p>
      </div>

      <dl class="guidelines__list">
        <div>
          <dt>Use only for</dt>
          <dd><b>Events and launches.</b> The banner and its background appear only for an event
            or a launch, with artwork made for it.</dd>
        </div>
        <div>
          <dt>Layout</dt>
          <dd><b>Not fixed.</b> Arrange the content to suit each event or launch. Only the sizes
            below stay the same.</dd>
        </div>
        <div>
          <dt>Title</dt>
          <dd>Font size <b>18 px</b>, line height 22 px. Inter Black Italic.</dd>
        </div>
        <div>
          <dt>Note</dt>
          <dd>Font size <b>12 px</b>, line height 16 px. Inter Medium.</dd>
        </div>
        <div>
          <dt>CTA</dt>
          <dd><b>101 × 36 px</b>, radius 11. Label 12.5 px, line height 14 px, Inter Medium.</dd>
        </div>
        <div>
          <dt>Banner canvas</dt>
          <dd><b>375 × 210 px</b>, full width from the top of the screen: 44 px behind the status
            bar, 106 px visible, 60 px under the sheet. Export at @3x: 1125 × 630.</dd>
        </div>
        <div>
          <dt>Behind the status bar</dt>
          <dd><b>Top 44 px, background art only.</b> The status bar turns clear with white icons.
            No text, logo or CTA here.</dd>
        </div>
        <div>
          <dt>Under the bottom sheet</dt>
          <dd><b>Bottom 60 px, background art only.</b> The white sheet with rounded top corners
            covers it; continue the background under it.</dd>
        </div>
        <div>
          <dt>Black gradient</dt>
          <dd><b>Black 25%, Y −11 px, blur 7 px.</b> The sheet’s shadow, fading up over about 18 px
            of the banner. Drawn by the app, not in the artwork.</dd>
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
          <span style="flex: 48">48</span>
          <span style="flex: 36" class="is-arrow">→ 36</span>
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

/**
 * Build guidelines for Top Nav V2's banner, the card with its tooltip pointer that opens
 * under the Postpaid tab: the card drawn at 0.84 scale with each slot outlined, then the
 * specs and character limits. Sizes are NavNudge's own (sections.css); limits come from
 * measuring the copy in Inter.
 */
export function NudgeGuidelines() {
  const x = 150; // where the pointer sits in this drawing; on the page it follows the tab
  const p = 7.617;
  const outline =
    `M${x + p} 12H311C326.085 12 333.627 12 338.313 16.687C343 21.373 343 28.915 343 44V74` +
    `C343 89.085 343 96.627 338.313 101.313C333.627 106 326.085 106 311 106H32` +
    `C16.915 106 9.373 106 4.687 101.313C0 96.627 0 89.085 0 74V44` +
    `C0 28.915 0 21.373 4.687 16.687C9.373 12 16.915 12 32 12H${x - p}L${x} 0Z`;
  return el(`
    <aside class="guidelines guidelines--nudge" aria-label="Top Nav banner guidelines">
      <p class="guidelines__eyebrow">Top Nav · V2</p>
      <h2 class="guidelines__title">Banner and tooltip guidelines</h2>

      <div class="guidelines__map" role="img" aria-label="Banner layout, 343 by 106, with its tooltip pointer">
        <div class="nmap">
          <svg class="nmap__shape" width="343" height="106" viewBox="0 0 343 106" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="nmap-fill" x1="14.66" y1="106" x2="348.94" y2="48.08" gradientUnits="userSpaceOnUse">
                <stop stop-color="#D90C00" /><stop offset="1" stop-color="#FD6400" />
              </linearGradient>
            </defs>
            <path d="${outline}" fill="url(#nmap-fill)" />
          </svg>
          <span class="nmap__band">Tooltip · 12</span>
          <span class="nmap__box nmap__box--pointer" style="left: ${x - 8}px"></span>
          <span class="nmap__box nmap__box--title">Title</span>
          <span class="nmap__box nmap__box--text">Subtext</span>
          <span class="nmap__box nmap__box--photo">Image<br />145×88</span>
          <span class="nmap__box nmap__box--close">×</span>
          <span class="nmap__pad"></span>
        </div>
        <p class="guidelines__dims"><span>343 w</span><span>106 h (94 card + 12 tooltip)</span></p>
      </div>

      <dl class="guidelines__list">
        <div>
          <dt>Banner</dt>
          <dd>343 × 106 px in all, 16 px from each side of the screen: a 343 × 94 card with
            radius 32 and the 12 px tooltip pointer on top. Fill red #D90C00 to orange #FD6400,
            with a soft band of light drifting across every 6 s.</dd>
        </div>
        <div>
          <dt>Tooltip pointer</dt>
          <dd>Part of the banner: a triangle 15 × 12 px on the card’s top edge, its tip centred
            under the tab it points to (Postpaid). Kept at least 40 px from either end, clear of
            the rounded corners. The banner sits 14 px up over the tabs’ lower edge.</dd>
        </div>
        <div>
          <dt>Title</dt>
          <dd>Inter SemiBold 20/24, white, 1 line, 18 px from the left, 34 px from the top.<br />
            <b>Max 18 characters.</b></dd>
        </div>
        <div>
          <dt>Subtext</dt>
          <dd>Inter Regular 16/19, #F6F6F6, 1 line, 18 px from the left.<br />
            <b>Max 20 characters.</b></dd>
        </div>
        <div>
          <dt>Image container</dt>
          <dd>145 × 88 px at the card’s bottom right: 195 px from the left, 6 px below the
            card’s top, flush with its bottom. Transparent PNG at @3x (435 × 264), bottom-right corner radius 20. Keep the
            text clear of it: 10 px gap.</dd>
        </div>
        <div>
          <dt>Close</dt>
          <dd>20 × 20 px circle, black at 32%, white 10 px cross, 6 px from the right, 6 px below
            the card’s top. Tap area 44 × 44 px.</dd>
        </div>
        <div>
          <dt>Motion</dt>
          <dd>After the stroke has gone round the tab (1 s), the banner grows out of its pointer
            (0.6 s); every 5 s it swells to 103.5% and settles. Scrolling removes it.</dd>
        </div>
      </dl>
    </aside>
  `);
}

/**
 * Build guidelines for Top Nav V1's "Unlimited" tag on the Postpaid tile: the tile drawn
 * at 2× with the tag and its shimmer running, then the specs, shimmer timing and the
 * character limit. Sizes are the tag's own (sections.css); the limit comes from measuring
 * the copy in Inter.
 */
export function TagGuidelines() {
  return el(`
    <aside class="guidelines guidelines--tag" aria-label="Top Nav tag guidelines">
      <p class="guidelines__eyebrow">Top Nav · V1</p>
      <h2 class="guidelines__title">Unlimited tag guidelines</h2>

      <div class="guidelines__map" role="img" aria-label="The Postpaid tile at twice its size, with its tag and shimmer">
        <div class="tagmap">
          <div class="tagmap__tab">
            <span class="tagmap__tile"><img src="${asset("tab-postpaid.svg")}" alt="" width="32" height="32" /></span>
            <span class="tagmap__tag">Unlimited</span>
            <span class="tagmap__max" title="Max tag width: the tile's 64px"></span>
          </div>
          <ul class="tagmap__notes">
            <li><b>Tile</b> 64 × 64</li>
            <li><b>Tag</b> h 20 · max w 64</li>
            <li><b>Overhang</b> 8 below the tile</li>
            <li><b>Padding</b> 8 left · 8 right</li>
          </ul>
        </div>
      </div>

      <dl class="guidelines__list">
        <div>
          <dt>Tag</dt>
          <dd>20 px high, radius 28 (pill), black gradient #2D2B2B → #000 from top to bottom.
            Centred on the tile, 52 px from its top, so its lower 8 px hangs below the tile’s
            edge. 8 px padding left and right; width follows the word, never wider than the
            64 px tile.</dd>
        </div>
        <div>
          <dt>Title</dt>
          <dd>Inter Bold 10/20, cream #FFF0B8, 1 line, centred.<br />
            <b>Max 9 characters</b> (48 px of text inside the 64 px tile). “Unlimited” is 9
            characters, 47 px. Wide letters (W, M, capitals) take more room: keep those words to 7.</dd>
        </div>
        <div>
          <dt>Shimmer</dt>
          <dd>A slanted band of light, 40 px wide, tilted −16°, white at 16% → 50% → 16% with soft
            transparent edges, clipped to the tag.</dd>
        </div>
        <div>
          <dt>Shimmer timing</dt>
          <dd>Loops every <b>2.8 s</b>: the band sweeps left to right in 1.7 s (60% of the loop),
            from 46 px before the tag to 72 px past its start, easing in and out
            (cubic-bezier 0.45, 0, 0.55, 1), then rests 1.1 s before the next pass.
            Off for reduced motion.</dd>
        </div>
      </dl>
    </aside>
  `);
}

/**
 * Build guidelines for Top Nav V4's tag, whose word swaps between "Unlimited" and "Data":
 * the tile at 2× with both words sliding and the fainter glint, then the specs, the
 * character limit for each word and the timing. Sizes and timing are the tag's own
 * (sections.css); the limits come from measuring the copy in Inter.
 */
export function TagSwapGuidelines() {
  return el(`
    <aside class="guidelines guidelines--tagswap" aria-label="Top Nav V4 tag guidelines">
      <p class="guidelines__eyebrow">Top Nav · V4</p>
      <h2 class="guidelines__title">Unlimited · Data tag guidelines</h2>

      <div class="guidelines__map" role="img" aria-label="The Postpaid tile at twice its size, its tag swapping between two words">
        <div class="tagmap">
          <div class="tagmap__tab">
            <span class="tagmap__tile"><img src="${asset("tab-postpaid.svg")}" alt="" width="32" height="32" /></span>
            <span class="tagmap__tag tagmap__tag--swap"><span class="tagmap__words"><span>Unlimited</span><span>Data</span></span></span>
            <span class="tagmap__max"></span>
          </div>
          <ul class="tagmap__notes">
            <li><b>Word 1</b> Unlimited · max 9</li>
            <li><b>Word 2</b> Data · max 9</li>
            <li><b>Tag</b> h 20 · max w 64</li>
            <li><b>Loop</b> 6 s</li>
          </ul>
        </div>
      </div>

      <dl class="guidelines__list">
        <div>
          <dt>Tag</dt>
          <dd>Same tag as V1: 20 px high, pill (radius 28), black gradient #2D2B2B → #000,
            centred on the tile with 8 px hanging below it, 8 px padding left and right.
            Its width is set by the longer of the two words, never wider than the 64 px tile.</dd>
        </div>
        <div>
          <dt>Word 1 (first shown)</dt>
          <dd>Inter Bold 10/20, cream #FFF0B8, 1 line, centred.<br />
            <b>Max 9 characters</b>. “Unlimited” is 9 characters, 47 px.</dd>
        </div>
        <div>
          <dt>Word 2 (swapped in)</dt>
          <dd>Same type and colour.<br /><b>Max 9 characters</b>. “Data” is 4. Wide letters
            (W, M, capitals) take more room: keep those words to 7. Keep the two words close in
            length, or the shorter one floats in a tag sized for the longer.</dd>
        </div>
        <div>
          <dt>Word swap</dt>
          <dd>Loops every <b>6 s</b>. Each word rests <b>2.5 s</b>, then slides up and out as the
            other slides up in from below, in <b>0.5 s</b> (cubic-bezier 0.65, 0, 0.35, 1). The
            tag clips them, so each moves 20 px, its own height.</dd>
        </div>
        <div>
          <dt>Shimmer</dt>
          <dd>Fainter than V1’s: a band 48 px wide, tilted −16°, white at 16% at its centre fading
            to clear at both edges, clipped to the tag.</dd>
        </div>
        <div>
          <dt>Shimmer timing</dt>
          <dd>Loops every <b>3 s</b>, half the swap, so it crosses each word once, in the middle of
            its rest and never during a slide: starts 0.7 s in, sweeps in <b>1.26 s</b> (from 56 px
            before the tag to 72 px past its start), then rests 1.74 s. Off for reduced motion.</dd>
        </div>
      </dl>
    </aside>
  `);
}

/**
 * Build guidelines for Top Nav V3, the Smart Icon: the first slot in the tab row, which
 * plays a Lottie JSON (or shows an image). The slot drawn at 2× with the real animation in
 * it, then where it may be used, what a tap does, and the limits the file must keep to.
 * Sizes are the slot's own (inventories.css); the limits are set from today's file
 * (100 × 100, 60 fps, 5 s, 10 layers, 6 embedded PNGs, 69 KB) with a little headroom.
 */
export function SmartIconGuidelines() {
  const root = el(`
    <aside class="guidelines guidelines--smart" aria-label="Top Nav V3 Smart Icon guidelines">
      <p class="guidelines__eyebrow">Top Nav · V3</p>
      <h2 class="guidelines__title">Smart Icon guidelines</h2>

      <div class="guidelines__map" role="img" aria-label="The Smart Icon slot at twice its size, playing its animation">
        <div class="tagmap">
          <div class="smap">
            <img class="smap__glow" src="${asset("inv3-glow.svg")}" alt="" />
            <span class="smap__art"></span>
            <span class="smap__slot"></span>
          </div>
          <ul class="tagmap__notes">
            <li><b>Slot</b> 56 × 63</li>
            <li><b>Canvas</b> 100 × 100 JSON, shown at 68</li>
            <li><b>Artwork</b> inner 80 × 80</li>
            <li><b>Position</b> first in the tab row</li>
          </ul>
        </div>
      </div>

      <dl class="guidelines__list">
        <div>
          <dt>Use only for</dt>
          <dd><b>Special offers and special campaigns.</b> It is not a permanent tab: it appears
            for the length of a campaign and is removed when it ends. One at a time.</dd>
        </div>
        <div>
          <dt>On tap</dt>
          <dd>Works like any top nav tab: the icon becomes the selected tab and the page under the
            tab row changes to the campaign’s landing page. The header and tab row stay put;
            tapping another tab brings its page back.</dd>
        </div>
        <div>
          <dt>Format</dt>
          <dd><b>Lottie JSON</b>, or a <b>static image</b> (PNG or WebP, transparent, 168 × 168 at
            @3x, max 30 KB) when there is no animation.</dd>
        </div>
        <div>
          <dt>Slot and canvas</dt>
          <dd>The slot is 56 px wide, first in the tab row, centred on its height. The JSON canvas
            is 100 × 100, drawn at 68 × 68 behind a soft glow; keep the artwork in the centre
            80 × 80 so it stays inside the slot. On scroll it shrinks with the row to 58%.</dd>
        </div>
        <div>
          <dt>JSON limits (keep it light)</dt>
          <dd>
            <b>File size: max 100 KB</b>, aim for 70 KB or less.<br />
            <b>Length: max 5 s</b> per loop; it loops while on screen and pauses off it.<br />
            <b>Frame rate: 30 fps</b> preferred, 60 at most.<br />
            <b>Layers: max 12.</b> Shape layers first; no expressions, effects, blurs, masks
            or 3D layers.<br />
            <b>Embedded images: max 6</b>, each max 200 × 200 px and 10 KB, inside the file
            (no external links).<br />
            <b>Text:</b> outlined to shapes, max 2 short lines (about 12 characters each).
          </dd>
        </div>
        <div>
          <dt>Reduced motion</dt>
          <dd>Mark one frame where the offer is fully readable; it holds on that frame instead of
            looping (today’s: frame 210).</dd>
        </div>
      </dl>
    </aside>
  `);

  // The player and the file load only once the panel is on screen (it is hidden in other versions).
  const art = root.querySelector(".smap__art");
  let anim = null;
  new IntersectionObserver(async ([entry]) => {
    if (entry.isIntersecting && !anim) {
      const lottie = await loadLottie();
      anim ??= lottie.loadAnimation({ container: art, renderer: "svg", loop: true, autoplay: true, path: asset("inv3-refer-save.json") });
    }
    if (anim) entry.isIntersecting ? anim.play() : anim.pause();
  }).observe(art);
  return root;
}
