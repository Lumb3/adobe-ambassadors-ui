export const letter = 'M42 24H86V101C86 127 98 140 120 140C142 140 154 127 154 101V24H198V104C198 155 168 176 120 176C72 176 42 155 42 104Z'
const archPhoto = '/assets/images/hero-delicate-arch.webp'
const nightPhoto = '/assets/images/hero-buck-canyon.webp'
const aspenPhoto = '/assets/images/hero-box-creek.webp'

export default function HeroUArtwork({ active, label, remixed }) {
  return (
    <svg className="hero-u-art" data-remixed={remixed || undefined} viewBox="8 7 224 194" role="img" aria-label={label}>
      <defs>
        <path id="hero-u-letter" d={letter} />
        <clipPath id="hero-u-clip"><use href="#hero-u-letter" /></clipPath>
        <clipPath id="hero-u-collage"><path d="M31 100 53 104 84 95 112 120 146 119 172 145 210 151V200H31Z" /></clipPath>
        <clipPath id="hero-u-photo-half"><path d="M120 16H206V185H120Z" /></clipPath>
        <pattern id="hero-u-stripe" width="12" height="12" patternTransform="rotate(40)" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="var(--coral)" />
          <rect width="3" height="12" fill="var(--blue)" />
        </pattern>
        <linearGradient id="hero-u-wash" x2=".88" y2="1">
          <stop stopColor="#fff1c1" />
          <stop offset=".44" stopColor="#a9def0" />
          <stop offset="1" stopColor="#6b85cb" />
        </linearGradient>
      </defs>

      <g data-technique="illustrator" className={active === 'illustrator' ? 'is-current' : undefined}>
        <g className="u-vector-fill">
          <use href="#hero-u-letter" fill="#eebc48" transform="translate(8 8)" />
          <g clipPath="url(#hero-u-clip)">
            <rect x="42" y="24" width="156" height="156" fill="var(--blue)" />
            <path d="M28 20H105V62Q72 109 36 69Z" fill="var(--sun)" />
            <path d="M39 111 89 50 125 128H39Z" fill="#9bc5b7" />
            <path d="M143 20H202V179H143Z" fill="url(#hero-u-stripe)" />
            <path d="M36 138C73 103 101 116 117 150S153 187 169 190" fill="none" stroke="#fcf8ed" strokeWidth="4" />
          </g>
        </g>
        <path className="u-vector-trace" d={letter} pathLength="1" fill="none" stroke="var(--paper-light)" strokeWidth="1" />
        <path d="M40 22h4v4h-4zM84 22h4v4h-4zM152 22h4v4h-4zM196 22h4v4h-4zM118 174h4v4h-4z"
          fill="var(--paper-light)" stroke="var(--blue)" strokeWidth=".8" />
      </g>

      <g data-technique="photoshop" className={active === 'photoshop' ? 'is-current' : undefined}>
        <use href="#hero-u-letter" fill="#d97249" transform="translate(5 5)" />
        <g clipPath="url(#hero-u-clip)">
          <g className="u-mask-sweep">
            <image href={nightPhoto} x="32" y="17" width="179" height="174" preserveAspectRatio="xMaxYMin slice" style={{ filter: 'brightness(1.55) saturate(1.24)' }} />
            <image href={archPhoto} x="40" y="19" width="48" height="118" preserveAspectRatio="xMidYMin slice" style={{ filter: 'brightness(1.28) saturate(1.18)' }} />
            <image href={archPhoto} x="30" y="92" width="181" height="105" preserveAspectRatio="xMidYMax slice" clipPath="url(#hero-u-collage)" style={{ filter: 'brightness(1.38) saturate(1.22)' }} />
            <path d="M31 100 53 104 84 95 112 120 146 119 172 145 210 151" fill="none" stroke="#fff0cd" strokeWidth="2" />
          </g>
        </g>
        <use href="#hero-u-letter" fill="none" stroke="#fff4d9" strokeWidth="2" />
      </g>

      <g data-technique="indesign" className={active === 'indesign' ? 'is-current' : undefined}>
        <g className="u-page-left">
          <path d="M17 32H109Q118 32 121 36V173Q115 169 105 169H17Z" fill="#45231d" />
          <path d="M17 32H109Q118 32 121 36V167Q115 163 105 163H17Z" fill="var(--ochre-light)" />
          <path d="M28 39V155M73 39V155M111 39V155M26 47H121M26 152H121" fill="none" stroke="#a03f3d" strokeOpacity=".48" strokeWidth=".7" />
          <path d="M28 130H64M28 135H60M28 140H65" stroke="#623026" strokeWidth="1.2" />
        </g>
        <g className="u-page-right">
          <path d="M121 36Q125 32 134 32H224V169H137Q126 169 121 173Z" fill="#45231d" />
          <path d="M121 36Q125 32 134 32H224V163H137Q126 163 121 167Z" fill="#fff3db" />
          <path d="M132 39V155M173 39V155M213 39V155M121 47H215M121 152H215" fill="none" stroke="#a03f3d" strokeOpacity=".48" strokeWidth=".7" />
          <path d="M178 130H213M178 135H209M178 140H213" stroke="#623026" strokeWidth="1.2" />
        </g>
        <g className="u-page-print">
          <use href="#hero-u-letter" transform="translate(30 24) scale(.75)" fill="#941f21" />
          <path d="M27 52H39M202 52H214M27 149H33M208 149H214" stroke="#941f21" strokeWidth="2" />
        </g>
        <path d="M121 36V166" stroke="#623026" strokeOpacity=".55" strokeWidth="1.2" />
      </g>

      <g data-technique="after-effects" className={active === 'after-effects' ? 'is-current' : undefined}>
        <use className="hero-u-echo" href="#hero-u-letter" x="18" y="-12" fill="none" stroke="#91e1cb" strokeWidth="2" opacity=".55" />
        <use className="hero-u-echo" href="#hero-u-letter" x="10" y="-6" fill="none" stroke="#91e1cb" strokeWidth="2" opacity=".85" />
        <use href="#hero-u-letter" fill="#99e7d1" stroke="#e5ffef" strokeWidth="1.5" />
        <path d="M42 191H198" stroke="#adf0da" strokeWidth="1" />
        <path d="m42 187 4 4-4 4-4-4zm78 0 4 4-4 4-4-4zm78 0 4 4-4 4-4-4z" fill="#adf0da" />
      </g>

      <g data-technique="lightroom" className={active === 'lightroom' ? 'is-current' : undefined}>
        <g clipPath="url(#hero-u-clip)">
          <image href={aspenPhoto} x="35" y="18" width="170" height="167" style={{ filter: 'grayscale(.94) brightness(1.18)' }} preserveAspectRatio="xMidYMid slice" />
          <g clipPath="url(#hero-u-photo-half)">
            <g className="u-grade-wipe">
              <image href={aspenPhoto} x="35" y="18" width="170" height="167" style={{ filter: 'saturate(1.48) brightness(1.25)' }} preserveAspectRatio="xMidYMid slice" />
              <path d="M120 18V184" stroke="#fff3de" strokeWidth="2" />
            </g>
          </g>
        </g>
        <use href="#hero-u-letter" fill="none" stroke="#fff3de" strokeWidth="2" />
      </g>

      <g data-technique="fresco" className={active === 'fresco' ? 'is-current' : undefined}>
        <use href="#hero-u-letter" fill="#ffedd8" stroke="#ffedd8" strokeWidth="2" />
        <g clipPath="url(#hero-u-clip)">
          <path className="u-brush-stroke" pathLength="1" d="M63 9C85 47 41 105 113 146S174 146 206 180" fill="none" stroke="url(#hero-u-wash)" strokeWidth="65" strokeLinecap="round" />
          <path className="u-brush-stroke" pathLength="1" d="M177 5C166 52 206 69 168 123S91 158 79 202" fill="none" stroke="#fa8569" strokeOpacity=".64" strokeWidth="55" strokeLinecap="round" />
          <g className="u-brush-detail">
            <path d="M58 60C62 99 48 111 87 151S144 159 154 177M172 18C172 49 188 63 174 98" fill="none" stroke="#fff2e6" strokeOpacity=".5" strokeWidth="5" strokeLinecap="round" />
            <path d="M49 86C47 114 63 134 97 155M183 43C178 69 190 83 177 105" fill="none" stroke="#695f9d" strokeOpacity=".25" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  )
}
