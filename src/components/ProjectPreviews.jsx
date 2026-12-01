import './ProjectPreviews.css'

// Animated stand-ins for projects that can't be opened in a browser.

const fileIcons = {
  image: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  ),
  doc: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6M8 13h8M8 17h5" />
    </svg>
  ),
  video: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="14" height="12" rx="2" />
      <path d="m16 10 6-3v10l-6-3" />
    </svg>
  ),
}

// Fayl tiklovchi: a deep scan fills up, deleted files surface one by one, get ticked and restored.
export function RecoveryMock({ mock, title }) {
  return (
    <div className="project-thumb-placeholder rec-thumb">
      <div className="rec-win" aria-hidden="true">
        <div className="rec-body">
          <div className="rec-head">
            <span className="rec-logo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 12a8 8 0 1 1-2.3-5.7" />
                <path d="M20 4v4.5h-4.5" />
              </svg>
            </span>
            <strong>{title}</strong>
            <span className="rec-btn">
              <span className="rec-btn-idle">{mock.recover}</span>
              <span className="rec-btn-done">✓ {mock.done}</span>
            </span>
          </div>

          <div className="rec-scan">
            <div className="rec-scan-row">
              <span>{mock.scanning}</span>
              <span className="rec-pct" />
            </div>
            <div className="rec-bar">
              <i />
            </div>
          </div>

          <ul className="rec-files">
            {mock.files.map(([name, size, type], i) => (
              <li className={`rec-row rec-row-${i + 1}`} key={name}>
                <span className="rec-check" />
                <span className={`rec-ico rec-ico-${type}`}>{fileIcons[type]}</span>
                <span className="rec-name">{name}</span>
                <span className="rec-size">{size}</span>
                <span className="rec-ok">{mock.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function Person() {
  return (
    <svg viewBox="0 0 40 40" className="pm-person">
      <circle cx="20" cy="15" r="7" />
      <path d="M6 40c1-9 7-14 14-14s13 5 14 14z" />
    </svg>
  )
}

const LANGS = [
  ['UZ', 'SEMINAR'],
  ['RU', 'СЕМИНАР'],
  ['EN', 'SEMINAR'],
  ['中文', '研讨会'],
]

// E'lon yaratuvchi: a Word file and a photo go in, the photo loses its background,
// and the finished poster flips through its four languages.
export function PosterMock() {
  return (
    <div className="project-thumb-placeholder pm-thumb">
      <div className="pm-scene" aria-hidden="true">
        <div className="pm-inputs">
          <div className="pm-file pm-doc">
            <span className="pm-doc-ico">W</span>
            <span>seminar.docx</span>
          </div>
          <div className="pm-file pm-photo">
            <span className="pm-photo-pic">
              <i className="pm-photo-bg" />
              <i className="pm-photo-sweep" />
              <Person />
            </span>
            <span>foto.jpg</span>
          </div>
        </div>

        <div className="pm-flow">
          <i />
          <i />
          <i />
        </div>

        <div className="pm-poster-wrap">
          <div className="pm-poster">
            <div className="pm-poster-head">
              {LANGS.map(([code], i) => (
                <b className={`pm-lang pm-lang-${i + 1}`} key={code}>
                  {code}
                </b>
              ))}
            </div>
            <div className="pm-poster-title">
              {LANGS.map(([code, word], i) => (
                <b className={`pm-lang pm-lang-${i + 1}`} key={code}>
                  {word}
                </b>
              ))}
            </div>
            <span className="pm-poster-pic">
              <Person />
            </span>
            <i className="pm-line pm-line-1" />
            <i className="pm-line pm-line-2" />
            <i className="pm-line pm-line-3" />
          </div>
          <span className="pm-out">4 × JPG</span>
        </div>
      </div>
    </div>
  )
}
