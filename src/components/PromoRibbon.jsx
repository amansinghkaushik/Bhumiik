import { useEffect, useRef, useState } from 'react'

const RIBBON_FRONT_BODY_PATH =
  'M-40 -67 L50.3871 41.8496C224.387 251.347 834.387 506.073 1022.89 465.85'

const RIBBON_BACK_BODY_PATH =
  'M1022.89 465.85C1211.39 425.626 1252.89 335.704 1213.39 234.587C1173.89 133.47 1027.89 100.509 907.887 118.944C787.887 137.38 572.887 289.335 734.887 541.849C896.887 794.363 1576.89 613.357 1766.39 374.81 L1860 257'

const RIBBON_BODY_PATH = `${RIBBON_FRONT_BODY_PATH}C1211.39 425.626 1252.89 335.704 1213.39 234.587C1173.89 133.47 1027.89 100.509 907.887 118.944C787.887 137.38 572.887 289.335 734.887 541.849C896.887 794.363 1576.89 613.357 1766.39 374.81 L1860 257`

const TEXT_ENTRY_PREFIX = 'M-1355 -1650 L50.3871 41.8496'

// Full ribbon path with extended offscreen entry/exit for seamless positive startOffset looping
const RIBBON_TEXT_PATH = `${TEXT_ENTRY_PREFIX}C224.387 251.347 834.387 506.073 1022.89 465.85C1211.39 425.626 1252.89 335.704 1213.39 234.587C1173.89 133.47 1027.89 100.509 907.887 118.944C787.887 137.38 572.887 289.335 734.887 541.849C896.887 794.363 1576.89 613.357 1766.39 374.81 L3140 -1355`

// Exact front-strand prefix only (excludes the back loop so crossing never shows back-strand text)
const RIBBON_FRONT_TEXT_PATH = `${TEXT_ENTRY_PREFIX}C224.387 251.347 834.387 506.073 1022.89 465.85`

const CROSSING_PATCH_PATH =
  'M487.094 399.76L490.141 401.094L493.188 402.423L496.235 403.747L499.284 405.067L502.333 406.382L505.382 407.692L508.431 408.998L511.481 410.298L514.531 411.594L517.581 412.885L520.632 414.171L523.682 415.452L526.732 416.729L529.782 418L532.832 419.266L535.881 420.527L538.931 421.783L541.979 423.034L545.027 424.28L548.075 425.521L551.122 426.756L554.168 427.987L557.213 429.212L560.257 430.431L563.301 431.646L566.343 432.855L569.384 434.058L572.424 435.257L575.463 436.45L578.5 437.637L581.536 438.819L584.571 439.995L587.604 441.166L590.635 442.331L593.665 443.491L596.693 444.645L599.719 445.793L602.743 446.936L605.765 448.073L608.785 449.204L611.803 450.33L614.819 451.449L617.832 452.563L620.843 453.671L623.852 454.773L626.858 455.868L629.862 456.958L632.863 458.042L635.861 459.12L638.857 460.192L641.849 461.258L644.839 462.318L647.826 463.371L650.81 464.419L653.79 465.46L656.768 466.495L659.742 467.523L662.713 468.545L665.68 469.561L668.644 470.571L671.604 471.574L674.561 472.571L677.514 473.561L680.463 474.545L683.409 475.522L686.35 476.493L689.288 477.457L692.221 478.415L695.151 479.366L698.076 480.31L700.997 481.247L703.914 482.178L706.827 483.102L709.735 484.019L712.638 484.93L715.537 485.833L718.431 486.73L721.321 487.62L724.206 488.502L727.086 489.378L729.961 490.247L732.831 491.109L735.696 491.963L738.556 492.811L741.411 493.651L744.261 494.484L747.106 495.31L749.945 496.129L752.778 496.941L755.607 497.745L758.429 498.542L761.247 499.331L764.058 500.113L766.864 500.888L769.664 501.655L772.458 502.415L775.246 503.167L778.029 503.912L780.805 504.649L783.575 505.378L786.34 506.1L789.098 506.814L791.849 507.52L794.595 508.219L797.334 508.91L800.067 509.593L802.793 510.268L805.513 510.935L808.226 511.594L810.933 512.245L813.633 512.889L816.326 513.524L819.013 514.151L821.692 514.77L824.365 515.381L827.031 515.984L829.69 516.579L832.342 517.165L834.987 517.743L837.625 518.313L865.126 390.233L862.804 389.731L860.47 389.221L858.127 388.703L855.773 388.176L853.409 387.642L851.035 387.099L848.651 386.548L846.257 385.989L843.853 385.422L841.44 384.847L839.017 384.264L836.585 383.673L834.143 383.074L831.692 382.467L829.233 381.853L826.764 381.23L824.286 380.599L821.8 379.961L819.305 379.315L816.801 378.662L814.289 378L811.768 377.331L809.24 376.654L806.703 375.97L804.158 375.278L801.605 374.579L799.044 373.872L796.476 373.157L793.9 372.435L791.316 371.706L788.725 370.969L786.127 370.225L783.521 369.474L780.909 368.715L778.289 367.949L775.662 367.176L773.029 366.395L770.388 365.608L767.741 364.813L765.088 364.011L762.428 363.202L759.761 362.386L757.089 361.564L754.41 360.734L751.725 359.897L749.034 359.053L746.337 358.203L743.635 357.345L740.926 356.481L738.212 355.61L735.493 354.732L732.768 353.848L730.038 352.956L727.303 352.059L724.562 351.154L721.817 350.243L719.066 349.326L716.311 348.402L713.55 347.471L710.785 346.534L708.016 345.591L705.242 344.641L702.464 343.685L699.681 342.723L696.894 341.754L694.103 340.779L691.308 339.798L688.509 338.811L685.706 337.817L682.899 336.818L680.089 335.812L677.275 334.8L674.457 333.783L671.636 332.759L668.812 331.729L665.985 330.694L663.154 329.653L660.321 328.605L657.484 327.552L654.644 326.493L651.802 325.429L648.957 324.359L646.11 323.283L643.259 322.201L640.407 321.114L637.552 320.021L634.695 318.923L631.835 317.819L628.974 316.71L626.111 315.595L623.245 314.475L620.378 313.349L617.509 312.219L614.639 311.082L611.767 309.941L608.893 308.794L606.018 307.642L603.142 306.485L600.265 305.323L597.386 304.156L594.507 302.984L591.626 301.806L588.745 300.624L585.863 299.437L582.98 298.245L580.096 297.047L577.212 295.845L574.328 294.639L571.443 293.427L568.558 292.211L565.673 290.99L562.788 289.764L559.903 288.533L557.018 287.298L554.133 286.059L551.249 284.815L548.364 283.566L545.481 282.313L542.597 281.055L539.715 279.793L487.094 399.76Z'

const PHRASE =
  'FREE DELIVERY \u2022 EASY RETURN \u2022 EXTRA 15% OFF ON PREPAID ORDER \u2022 '
const FULL_REPEATED_PHRASE = PHRASE.repeat(7)
const FRONT_REPEATED_PHRASE = PHRASE.repeat(4)
const SPEED_PX_PER_SEC = 85
const DRAW_DURATION_MS = 1500

function easeInOutSCurve(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function PromoRibbon() {
  const containerRef = useRef(null)
  const ribbonBodyRef = useRef(null)
  const frontCoverRef = useRef(null)
  const backCoverRef = useRef(null)
  const mainPathRef = useRef(null)
  const crossingPathRef = useRef(null)
  const measureTextRef = useRef(null)

  const [isDrawComplete, setIsDrawComplete] = useState(false)
  const hasStartedRef = useRef(false)
  const drawStartRef = useRef(0)
  const lengthsRef = useRef({ total: 3600, front: 1200, back: 2400 })
  const phraseLenRef = useRef(1500)
  const offsetRef = useRef(0)

  // Trigger slightly before the ribbon enters the bottom of the viewport, one-shot only
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasStartedRef.current) {
          hasStartedRef.current = true
          drawStartRef.current = performance.now()
          observer.disconnect()
        }
      },
      { threshold: 0, rootMargin: '0px 0px 220px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let rafId = 0
    let lastTime = performance.now()
    let finishedDrawing = false

    const totalLen = ribbonBodyRef.current?.getTotalLength() || 3600
    const frontLen = frontCoverRef.current?.getTotalLength() || 1200
    const backLen = backCoverRef.current?.getTotalLength() || 2400
    lengthsRef.current = { total: totalLen, front: frontLen, back: backLen }

    if (ribbonBodyRef.current) {
      ribbonBodyRef.current.style.strokeDasharray = `${totalLen}`
      ribbonBodyRef.current.style.strokeDashoffset = `${totalLen}`
    }
    if (frontCoverRef.current) {
      frontCoverRef.current.style.strokeDasharray = `${frontLen} ${frontLen}`
      frontCoverRef.current.style.strokeDashoffset = '0'
    }
    if (backCoverRef.current) {
      backCoverRef.current.style.strokeDasharray = `${backLen} ${backLen}`
      backCoverRef.current.style.strokeDashoffset = '0'
    }

    function measurePhraseLength() {
      let len = 0
      if (measureTextRef.current) {
        try {
          len = measureTextRef.current.getSubStringLength(0, PHRASE.length)
        } catch {
          len = 0
        }
      }
      if ((!len || len < 200) && mainPathRef.current) {
        try {
          len = mainPathRef.current.getSubStringLength(0, PHRASE.length)
        } catch {
          len = 0
        }
      }
      if (len > 200) {
        const prevLen = phraseLenRef.current
        phraseLenRef.current = len
        offsetRef.current = (offsetRef.current / prevLen) * len
      }
    }

    measurePhraseLength()
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measurePhraseLength)
    }

    function step(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      // Smooth zero-mask 0-to-full draw using matched cover strokes
      if (hasStartedRef.current && !finishedDrawing) {
        const rawT = Math.min(
          1,
          (now - drawStartRef.current) / DRAW_DURATION_MS,
        )
        const eased = easeInOutSCurve(rawT)
        const { total, front, back } = lengthsRef.current
        const drawnPx = total * eased

        if (ribbonBodyRef.current) {
          ribbonBodyRef.current.style.strokeDashoffset = `${(total - drawnPx).toFixed(2)}`
        }

        if (frontCoverRef.current) {
          const frontP = Math.min(1, drawnPx / front)
          frontCoverRef.current.style.strokeDashoffset = `${(-front * frontP).toFixed(2)}`
        }

        if (backCoverRef.current) {
          const backP = Math.max(0, Math.min(1, (drawnPx - front) / back))
          backCoverRef.current.style.strokeDashoffset = `${(-back * backP).toFixed(2)}`
        }

        if (rawT >= 1) {
          finishedDrawing = true
          if (ribbonBodyRef.current) {
            ribbonBodyRef.current.style.strokeDasharray = 'none'
            ribbonBodyRef.current.style.strokeDashoffset = '0'
          }
          setIsDrawComplete(true)
        }
      }

      // Smooth left-to-right endless text revolution along the ribbon
      if (hasStartedRef.current) {
        const period = phraseLenRef.current
        offsetRef.current += SPEED_PX_PER_SEC * dt
        if (offsetRef.current >= period) {
          offsetRef.current -= period
        }

        const val = offsetRef.current.toFixed(2)
        if (mainPathRef.current) {
          mainPathRef.current.setAttribute('startOffset', val)
        }
        if (crossingPathRef.current) {
          crossingPathRef.current.setAttribute('startOffset', val)
        }
      }

      rafId = window.requestAnimationFrame(step)
    }

    rafId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  return (
    <div
      ref={containerRef}
      className="w-full overflow-x-clip py-8 md:py-12 lg:py-[54px] select-none pointer-events-none"
      aria-label="Free delivery, easy return, extra 15% off on prepaid order"
    >
      <div className="w-[1440px] max-w-none mx-auto relative left-1/2 -translate-x-1/2 max-[1440px]:w-full max-[1440px]:left-0 max-[1440px]:translate-x-0">
        <div className="w-[126.2%] -ml-[9.1%]">
          <svg
            preserveAspectRatio="none"
            overflow="visible"
            viewBox="0 0 1817.67 729.349"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="block w-full h-auto max-w-none transform-gpu"
            aria-hidden="true"
          >
            <defs>
              <path id="promo-ribbon-text-path" d={RIBBON_TEXT_PATH} />
              <path id="promo-front-text-path" d={RIBBON_FRONT_TEXT_PATH} />
              <clipPath id="promo-ribbon-clip">
                <rect x="0" y="-40" width="1817.67" height="800" />
              </clipPath>
              <clipPath id="promo-front-clip">
                <rect x="480" y="250" width="400" height="290" />
              </clipPath>
            </defs>

            {/* Hidden text element for exact phrase length measurement */}
            <text
              ref={measureTextRef}
              visibility="hidden"
              fontFamily='"Atelier", sans-serif'
              fontSize="36"
              letterSpacing="1.6"
            >
              {FRONT_REPEATED_PHRASE}
            </text>

            {/* Base green ribbon drawing from 0 to full */}
            <path
              ref={ribbonBodyRef}
              d={RIBBON_BODY_PATH}
              stroke="#05350D"
              strokeWidth="131"
              fill="none"
            />

            {/* Full-ribbon revolving text */}
            <g clipPath="url(#promo-ribbon-clip)">
              <text
                fill="#FFFFFF"
                fontFamily='"Atelier", sans-serif'
                fontSize="36"
                letterSpacing="1.6"
                dy="0.34em"
                textRendering="optimizeSpeed"
              >
                <textPath
                  ref={mainPathRef}
                  href="#promo-ribbon-text-path"
                  startOffset="0"
                >
                  {FULL_REPEATED_PHRASE}
                </textPath>
              </text>
            </g>

            {/* Back-loop cover stroke (behind the crossing patch) */}
            {!isDrawComplete && (
              <path
                ref={backCoverRef}
                d={RIBBON_BACK_BODY_PATH}
                stroke="#d1ead6"
                strokeWidth="138"
                fill="none"
              />
            )}

            {/* Front crossing patch + front-strand-only text */}
            <g>
              <path d={CROSSING_PATCH_PATH} fill="#05350D" />
              <g clipPath="url(#promo-front-clip)">
                <text
                  fill="#FFFFFF"
                  fontFamily='"Atelier", sans-serif'
                  fontSize="36"
                  letterSpacing="1.6"
                  dy="0.34em"
                  textRendering="optimizeSpeed"
                >
                  <textPath
                    ref={crossingPathRef}
                    href="#promo-front-text-path"
                    startOffset="0"
                  >
                    {FRONT_REPEATED_PHRASE}
                  </textPath>
                </text>
              </g>
            </g>

            {/* Front cover stroke painted above crossing so 0-to-full reveal starts cleanly */}
            {!isDrawComplete && (
              <path
                ref={frontCoverRef}
                d={RIBBON_FRONT_BODY_PATH}
                stroke="#d1ead6"
                strokeWidth="140"
                fill="none"
              />
            )}
          </svg>
        </div>
      </div>
    </div>
  )
}

export default PromoRibbon
