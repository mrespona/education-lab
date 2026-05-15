// prototype-shared.jsx — Aula · primitivas compartidas + iconos + pantallas 1-2

// ───────────── Icons (Lucide-style) ─────────────
const Svg = ({ size = 20, sw = 2, c, fill = 'none', children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill}
       stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
       style={{ flexShrink: 0 }}>{children}</svg>
);
const I = {
  bell:    (p) => <Svg {...p}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></Svg>,
  book:    (p) => <Svg {...p}><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22.5z"/><path d="M4 4.5v15A2.5 2.5 0 0 1 6.5 17H20"/></Svg>,
  arrow:   (p) => <Svg {...p}><path d="M5 12h14M13 5l7 7-7 7"/></Svg>,
  back:    (p) => <Svg {...p}><path d="M19 12H5M12 19l-7-7 7-7"/></Svg>,
  close:   (p) => <Svg {...p}><path d="M18 6 6 18M6 6l12 12"/></Svg>,
  timer:   (p) => <Svg {...p}><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></Svg>,
  brain:   (p) => <Svg {...p}><path d="M9.5 2A2.5 2.5 0 0 0 7 4.5v.5a3 3 0 0 0-2 2.83A3 3 0 0 0 4 11a3 3 0 0 0 1 5 3 3 0 0 0 3 4.5 3 3 0 0 0 4-.5V4.5A2.5 2.5 0 0 0 9.5 2zM14.5 2A2.5 2.5 0 0 1 17 4.5v.5a3 3 0 0 1 2 2.83A3 3 0 0 1 20 11a3 3 0 0 1-1 5 3 3 0 0 1-3 4.5 3 3 0 0 1-4-.5"/></Svg>,
  home:    (p) => <Svg {...p}><path d="M3 11l9-8 9 8M5 10v10h14V10"/></Svg>,
  clock:   (p) => <Svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Svg>,
  users:   (p) => <Svg {...p}><circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14.5 20c0-2.5 1.5-5 4-5s2.5 2.5 2.5 5"/></Svg>,
  user:    (p) => <Svg {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></Svg>,
  camera:  (p) => <Svg {...p}><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/></Svg>,
  file:    (p) => <Svg {...p}><path d="M14 2H6v20h12V6z"/><path d="M14 2v4h4"/></Svg>,
  text:    (p) => <Svg {...p}><path d="M4 6h16M4 12h12M4 18h8"/></Svg>,
  mic:     (p) => <Svg {...p}><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></Svg>,
  info:    (p) => <Svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 8v.5"/></Svg>,
  warn:    (p) => <Svg {...p}><path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18v.5"/></Svg>,
  check:   (p) => <Svg {...p}><path d="M4 12l5 5L20 6"/></Svg>,
  checkc:  (p) => <Svg {...p}><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></Svg>,
  plus:    (p) => <Svg {...p}><path d="M12 5v14M5 12h14"/></Svg>,
  more:    (p) => <Svg {...p}><circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/></Svg>,
  crop:    (p) => <Svg {...p}><path d="M6 2v16h16M2 6h16v16"/></Svg>,
  edit:    (p) => <Svg {...p}><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></Svg>,
  refresh: (p) => <Svg {...p}><path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/></Svg>,
  send:    (p) => <Svg {...p}><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></Svg>,
  light:   (p) => <Svg {...p}><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 13c1 .9 1.5 1.7 1.5 3h5c0-1.3.5-2.1 1.5-3a7 7 0 0 0-4-13z"/></Svg>,
  share:   (p) => <Svg {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></Svg>,
  download:(p) => <Svg {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></Svg>,
  sparkle: (p) => <Svg {...p}><path d="M12 3l1.5 5L18 9.5 13.5 11 12 16l-1.5-5L6 9.5 10.5 8z"/><path d="M19 14l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7zM5 4l.5 1.5L7 6l-1.5.5L5 8l-.5-1.5L3 6l1.5-.5z" fill="currentColor" stroke="none"/></Svg>,
  star:    (p) => <Svg {...p}><path d="M12 3l2.6 6 6.4.5-4.9 4.3L17.6 20 12 16.5 6.4 20l1.5-6.2L3 9.5 9.4 9z"/></Svg>,
  thumbsUp:(p) => <Svg {...p}><path d="M7 22V11M2 13v7a2 2 0 0 0 2 2h3V11H4a2 2 0 0 0-2 2zM7 11l4-9c1.5 0 3 1.3 3 3v4h5a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 17.7 22H7"/></Svg>,
  thumbsDn:(p) => <Svg {...p}><path d="M17 2v11M22 11V4a2 2 0 0 0-2-2h-3v11h3a2 2 0 0 0 2-2zM17 13l-4 9c-1.5 0-3-1.3-3-3v-4H5a2 2 0 0 1-2-2.3l1.4-7A2 2 0 0 1 6.3 2H17"/></Svg>,
  paste:   (p) => <Svg {...p}><rect x="6" y="4" width="12" height="16" rx="2"/><path d="M9 4h6v3H9z" fill="currentColor" stroke="none"/></Svg>,
  bookmark:(p) => <Svg {...p}><path d="M5 3h14v18l-7-4-7 4z"/></Svg>,
  notes:   (p) => <Svg {...p}><path d="M5 3h11l3 3v15H5z"/><path d="M9 9h7M9 13h7M9 17h4"/></Svg>,
};

// ───────────── Shell / chrome ─────────────
const Shell = ({ children, dark = false }) => (
  <div className={dark ? 'aula-shell dark' : 'aula-shell'} style={{
    width: '100%', height: '100%',
    background: 'var(--background)', color: 'var(--foreground)',
    fontFamily: 'var(--font-sans)',
    display: 'flex', flexDirection: 'column', overflow: 'hidden',
    position: 'relative',
  }}>{children}</div>
);

const StatusBar = ({ dark = false }) => {
  if (window.AULA_HIDE_STATUS_BAR) return null;

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 28px 6px', height: 44, flexShrink: 0,
      color: dark ? '#fff' : '#000',
    }}>
      <span style={{ fontWeight: 600, fontSize: 15, fontFamily: '-apple-system, "SF Pro", system-ui' }}>9:41</span>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <svg width="17" height="11" viewBox="0 0 17 11"><g fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="0.6"/><rect x="4.5" y="5" width="3" height="6" rx="0.6"/>
          <rect x="9" y="2.5" width="3" height="8.5" rx="0.6"/><rect x="13.5" y="0" width="3" height="11" rx="0.6"/>
        </g></svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor">
          <path d="M7.5 3c2 0 3.8.8 5.2 2l1-1A8.5 8.5 0 0 0 7.5 1 8.5 8.5 0 0 0 1.3 4l1 1A7.5 7.5 0 0 1 7.5 3z"/>
          <path d="M7.5 6.2c1.2 0 2.3.4 3.2 1.2l1-1A6 6 0 0 0 7.5 4.7 6 6 0 0 0 3.3 6.4l1 1c.9-.8 2-1.2 3.2-1.2z"/>
          <circle cx="7.5" cy="9.3" r="1.3"/>
        </svg>
        <svg width="24" height="11" viewBox="0 0 24 11">
          <rect x="0.5" y="0.5" width="21" height="10" rx="3" stroke="currentColor" strokeOpacity="0.4" fill="none"/>
          <rect x="2" y="2" width="18" height="7" rx="1.5" fill="currentColor"/>
          <rect x="22.5" y="3.5" width="1.5" height="4" rx="0.5" fill="currentColor" opacity="0.4"/>
        </svg>
      </div>
    </div>
  );
};

const TabBar = ({ active = 'home', onTab }) => {
  const tabs = [
    ['home', 'Inicio', I.home],
    ['history', 'Historial', I.clock],
    ['family', 'Familia', I.users],
    ['profile', 'Yo', I.user],
  ];
  return (
    <div style={{
      borderTop: '1px solid var(--border)',
      background: 'var(--background)',
      paddingTop: 8, paddingBottom: 28,
      display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
      flexShrink: 0,
    }}>
      {tabs.map(([id, label, Ico]) => {
        const a = id === active;
        return (
          <button key={id} onClick={() => onTab && onTab(id)} style={{
            background: 'none', border: 'none', padding: '6px 0',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            color: a ? 'var(--primary)' : 'var(--muted-foreground)',
            fontFamily: 'inherit', fontSize: 11, fontWeight: a ? 600 : 500,
            cursor: 'pointer',
          }}>
            <Ico size={22} sw={a ? 2.2 : 1.8} />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
};

const TopBack = ({ title, step, total, onBack, onCancel, cancelLabel = 'Cancelar' }) => (
  <>
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '8px 16px 8px',
    }}>
      <button onClick={onBack} style={iconBtn}><I.back size={20} /></button>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>{title}</span>
        {step && total && (
          <span style={{ fontSize: 11, color: 'var(--muted-foreground)' }}>Paso {step} de {total}</span>
        )}
      </div>
      <button onClick={onCancel} style={{
        background: 'none', border: 'none', padding: '8px 4px',
        fontSize: 13, color: 'var(--muted-foreground)', fontWeight: 500,
        cursor: 'pointer', fontFamily: 'inherit', minWidth: 36, textAlign: 'right',
      }}>{cancelLabel}</button>
    </div>
    {step && total && (
      <div style={{ padding: '0 20px 4px', display: 'flex', gap: 4 }}>
        {Array.from({ length: total }, (_, i) => (
          <div key={i} style={{
            flex: 1, height: 3, borderRadius: 2,
            background: i < step ? 'var(--primary)' : 'var(--muted)',
            transition: 'background 200ms',
          }}/>
        ))}
      </div>
    )}
  </>
);

const iconBtn = {
  width: 36, height: 36, borderRadius: 999,
  background: 'var(--secondary)', border: '1px solid var(--border)',
  display: 'grid', placeItems: 'center',
  color: 'var(--foreground)', cursor: 'pointer',
};

const BottomCTA = ({ children, disabled, onClick, secondary, hint }) => (
  <div style={{
    padding: '12px 20px 24px',
    borderTop: '1px solid var(--border)',
    background: 'var(--background)',
    display: 'flex', flexDirection: 'column', gap: 8,
  }}>
    {hint && (
      <div style={{ fontSize: 11, color: 'var(--muted-foreground)', textAlign: 'center' }}>{hint}</div>
    )}
    {secondary && (
      <button onClick={secondary.onClick} style={{
        width: '100%', height: 46,
        background: 'transparent', color: 'var(--foreground)',
        border: '1px solid var(--border)', borderRadius: 12,
        fontSize: 14, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer',
      }}>{secondary.label}</button>
    )}
    <button onClick={onClick} disabled={disabled} style={{
      width: '100%', height: 50,
      background: disabled ? 'var(--muted)' : 'var(--primary)',
      color: disabled ? 'var(--muted-foreground)' : 'var(--primary-foreground)',
      border: 'none', borderRadius: 12,
      fontSize: 15, fontWeight: 600,
      fontFamily: 'inherit', cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'background 150ms',
      boxShadow: disabled ? 'none' : '0 6px 20px -8px oklch(0.35 0.13 270 / 0.5)',
    }}>{children}</button>
  </div>
);

const SectionLabel = ({ children, rightLink, onRightClick }) => (
  <div style={{
    display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
    margin: '22px 4px 10px',
  }}>
    <span style={{ fontSize: 13, fontWeight: 600 }}>{children}</span>
    {rightLink && (
      <button onClick={onRightClick} style={{
        background: 'none', border: 'none', padding: 0,
        fontSize: 12, color: 'var(--muted-foreground)', fontWeight: 500,
        cursor: 'pointer', fontFamily: 'inherit',
      }}>{rightLink}</button>
    )}
  </div>
);

// ───────────── 01 · Inicio ─────────────
const HomeScreen = ({ go }) => (
  <Shell>
    <StatusBar />
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '8px 20px 4px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 999,
          background: 'var(--secondary)', display: 'grid', placeItems: 'center',
          fontWeight: 600, fontSize: 13, border: '1px solid var(--border)',
        }}>MR</div>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span style={{ fontSize: 11, color: 'var(--muted-foreground)', fontWeight: 500 }}>Familia Ruiz</span>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Hola, María</span>
        </div>
      </div>
      <button style={iconBtn}><I.bell size={20} /></button>
    </div>

    <div style={{ flex: 1, overflow: 'auto', padding: '12px 20px 20px' }}>
      <div style={{ padding: '12px 4px 18px' }}>
        <h1 style={{ margin: 0, fontSize: 28, lineHeight: 1.15, fontWeight: 600, letterSpacing: '-0.02em' }}>
          ¿En qué tarea<br/>te acompañamos hoy?
        </h1>
        <p style={{ margin: '8px 0 0', fontSize: 14, color: 'var(--muted-foreground)', lineHeight: 1.5 }}>
          Te ayudo a entenderla — el ejercicio<br/>lo hace tu hijo.
        </p>
      </div>

      <button onClick={() => go('upload')} style={{
        width: '100%', textAlign: 'left',
        background: 'var(--primary)', color: 'var(--primary-foreground)',
        border: 'none', borderRadius: 18, padding: '20px 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 8px 24px -8px oklch(0.35 0.13 270 / 0.45)',
        cursor: 'pointer', fontFamily: 'inherit',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontSize: 11, opacity: 0.7, fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Empezar</span>
          <span style={{ fontSize: 19, fontWeight: 600, lineHeight: 1.2 }}>Ayudar con una tarea</span>
          <span style={{ fontSize: 13, opacity: 0.75, fontWeight: 400, marginTop: 2 }}>Foto · archivo · texto · audio</span>
        </div>
        <div style={{
          width: 44, height: 44, borderRadius: 999,
          background: 'rgba(255,255,255,0.15)',
          display: 'grid', placeItems: 'center',
        }}><I.arrow size={20} /></div>
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 10 }}>
        <button onClick={() => go('companion-routine')} style={secondaryCardStyle}>
          <div style={iconChip}><I.timer size={18} /></div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Rutina 5–10 min</span>
            <span style={{ fontSize: 11, color: 'var(--muted-foreground)', marginTop: 1 }}>Repasar un tema</span>
          </div>
        </button>
        <button onClick={() => go('companion-chat')} style={secondaryCardStyle}>
          <div style={iconChip}><I.brain size={18} /></div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Preguntar dudas</span>
            <span style={{ fontSize: 11, color: 'var(--muted-foreground)', marginTop: 1 }}>Modo conversación</span>
          </div>
        </button>
      </div>

      <SectionLabel>Continuar</SectionLabel>
      <button onClick={() => go('guide')} style={{
        width: '100%', background: 'var(--card)',
        border: '1px solid var(--border)', borderRadius: 14,
        padding: '12px 14px', display: 'flex',
        alignItems: 'center', justifyContent: 'space-between',
        cursor: 'pointer', fontFamily: 'inherit',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: 'oklch(0.95 0.04 270)', color: 'var(--primary)',
            display: 'grid', placeItems: 'center',
          }}><I.book size={20} /></div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left' }}>
            <span style={{ fontSize: 11, color: 'var(--muted-foreground)', fontWeight: 500 }}>Matemáticas · 4º Primaria</span>
            <span style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>Fracciones equivalentes</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
          <span style={{ fontSize: 11, color: 'var(--muted-foreground)' }}>3 de 5 pasos</span>
          <div style={{ width: 56, height: 4, borderRadius: 2, background: 'var(--muted)' }}>
            <div style={{ width: '60%', height: '100%', borderRadius: 2, background: 'var(--primary)' }} />
          </div>
        </div>
      </button>

      <SectionLabel rightLink="Ver todo">Reciente</SectionLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <RecentRow subject="Lengua · 3º Primaria" title="Comprensión lectora «El zorro»" when="Ayer" />
        <RecentRow subject="C. Naturales · 4º Primaria" title="El ciclo del agua" when="Lunes" />
      </div>
    </div>

    <TabBar active="home" />
  </Shell>
);

const secondaryCardStyle = {
  background: 'var(--card)', color: 'var(--card-foreground)',
  border: '1px solid var(--border)', borderRadius: 14,
  padding: '14px', textAlign: 'left', cursor: 'pointer',
  display: 'flex', flexDirection: 'column', gap: 10,
  fontFamily: 'inherit',
};
const iconChip = {
  width: 32, height: 32, borderRadius: 8,
  background: 'var(--secondary)', display: 'grid', placeItems: 'center',
  color: 'var(--foreground)',
};
const RecentRow = ({ subject, title, when }) => (
  <button style={{
    width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    background: 'var(--card)', border: '1px solid var(--border)',
    borderRadius: 12, padding: '10px 14px',
    cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
  }}>
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ fontSize: 11, color: 'var(--muted-foreground)', fontWeight: 500 }}>{subject}</span>
      <span style={{ fontSize: 13, fontWeight: 500, marginTop: 2 }}>{title}</span>
    </div>
    <span style={{ fontSize: 11, color: 'var(--muted-foreground)' }}>{when}</span>
  </button>
);

// ───────────── 02 · Cargar tarea ─────────────
const UploadScreen = ({ go, setData, data }) => {
  const [method, setMethod] = React.useState(data.method);
  const pick = (m) => { setMethod(m); setData({ ...data, method: m }); };

  return (
    <Shell>
      <StatusBar />
      <TopBack title="Cargar tarea" step={1} total={5}
        onBack={() => go('home')} onCancel={() => go('home')} />

      <div style={{ flex: 1, overflow: 'auto', padding: '20px 20px 16px' }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.015em' }}>
          ¿Cómo quieres compartir<br/>la tarea?
        </h2>
        <p style={{ margin: '8px 0 20px', fontSize: 13, color: 'var(--muted-foreground)', lineHeight: 1.5 }}>
          Elige el formato más cómodo. Después<br/>podrás revisar antes de analizarla.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          <UploadTile icon={I.camera} title="Foto" hint="Apunta al cuaderno" recommended
            selected={method === 'photo'} onClick={() => pick('photo')} />
          <UploadTile icon={I.file} title="Archivo" hint="PDF, imagen, doc"
            selected={method === 'file'} onClick={() => pick('file')} />
          <UploadTile icon={I.text} title="Escribir" hint="Pega o teclea"
            selected={method === 'text'} onClick={() => pick('text')} />
          <UploadTile icon={I.mic} title="Audio" hint="Léelo en voz alta"
            selected={method === 'audio'} onClick={() => pick('audio')} />
        </div>

        <button style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: 12,
          background: 'var(--card)', border: '1px dashed var(--border)',
          borderRadius: 12, padding: '12px 14px',
          cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
          color: 'var(--muted-foreground)',
        }} onClick={() => pick('paste')}>
          <I.paste size={18} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--foreground)' }}>Pegar desde el portapapeles</span>
            <span style={{ fontSize: 11 }}>Detectamos imagen o texto automáticamente</span>
          </div>
        </button>

        <div style={{
          marginTop: 16, padding: '12px 14px',
          background: 'oklch(0.97 0.02 90)',
          border: '1px solid oklch(0.9 0.04 90)',
          borderRadius: 12,
          display: 'flex', gap: 10, alignItems: 'flex-start',
        }}>
          <div style={{ color: 'oklch(0.55 0.13 70)', marginTop: 1 }}><I.info size={18} /></div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'oklch(0.35 0.08 70)' }}>Consejo</span>
            <span style={{ fontSize: 12, color: 'oklch(0.4 0.06 70)', marginTop: 2, lineHeight: 1.45 }}>
              Si la tarea tiene varios apartados, captura cada uno por separado o súbelos juntos en un PDF.
            </span>
          </div>
        </div>
      </div>

      <BottomCTA disabled={!method} onClick={() => go('preview')}>
        {method ? 'Continuar' : 'Selecciona un método para continuar'}
      </BottomCTA>
    </Shell>
  );
};

const UploadTile = ({ icon: Ico, title, hint, recommended, selected, onClick }) => (
  <button onClick={onClick} style={{
    background: 'var(--card)',
    border: selected ? '1.5px solid var(--primary)' : '1px solid var(--border)',
    borderRadius: 14, padding: '18px 14px',
    display: 'flex', flexDirection: 'column', gap: 12,
    alignItems: 'flex-start', textAlign: 'left',
    cursor: 'pointer', fontFamily: 'inherit',
    position: 'relative',
    boxShadow: selected ? '0 0 0 4px oklch(0.35 0.13 270 / 0.10)' : 'none',
    transition: 'border-color 150ms, box-shadow 150ms',
  }}>
    {recommended && !selected && (
      <span style={{
        position: 'absolute', top: 10, right: 10,
        fontSize: 9, fontWeight: 600, letterSpacing: '0.06em',
        textTransform: 'uppercase', color: 'var(--primary)',
      }}>Recomendado</span>
    )}
    {selected && (
      <span style={{
        position: 'absolute', top: 10, right: 10,
        width: 18, height: 18, borderRadius: 999,
        background: 'var(--primary)', color: 'var(--primary-foreground)',
        display: 'grid', placeItems: 'center',
      }}><I.check size={11} sw={3} /></span>
    )}
    <div style={{
      width: 38, height: 38, borderRadius: 10,
      background: selected ? 'var(--primary)' : 'var(--secondary)',
      color: selected ? 'var(--primary-foreground)' : 'var(--foreground)',
      display: 'grid', placeItems: 'center',
      transition: 'background 150ms',
    }}><Ico size={20} /></div>
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ fontSize: 14, fontWeight: 600 }}>{title}</span>
      <span style={{ fontSize: 11, color: 'var(--muted-foreground)', marginTop: 2 }}>{hint}</span>
    </div>
  </button>
);

Object.assign(window, {
  I, Shell, StatusBar, TabBar, TopBack, BottomCTA, SectionLabel,
  iconBtn, secondaryCardStyle,
  HomeScreen, UploadScreen,
});
