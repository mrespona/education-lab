// screens.jsx — Aula · Pantallas 1 (Inicio) y 2 (Cargar tarea)
// Sistema: shadcn/ui · Geist · neutral + primario índigo

// ──────────────────────────────────────────────────────────────
// Icon set — Lucide-style, stroke 2, currentColor
// ──────────────────────────────────────────────────────────────
const Icon = ({ d, size = 20, fill = 'none', strokeWidth = 2, children, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill}
       stroke="currentColor" strokeWidth={strokeWidth}
       strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, ...style }}>
    {children || (typeof d === 'string' ? <path d={d} /> : d)}
  </svg>
);

const I = {
  bell:   (p) => <Icon {...p}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></Icon>,
  spark:  (p) => <Icon {...p}><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></Icon>,
  book:   (p) => <Icon {...p}><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22.5z"/><path d="M4 4.5v15A2.5 2.5 0 0 1 6.5 17H20"/></Icon>,
  arrow:  (p) => <Icon {...p}><path d="M5 12h14M13 5l7 7-7 7"/></Icon>,
  back:   (p) => <Icon {...p}><path d="M19 12H5M12 19l-7-7 7-7"/></Icon>,
  timer:  (p) => <Icon {...p}><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></Icon>,
  brain:  (p) => <Icon {...p}><path d="M12 5a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 0 4 3 3 0 0 0 3 4 3 3 0 0 0 5 0V5z"/><path d="M12 5a3 3 0 0 1 3-3 3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1 0 4 3 3 0 0 1-3 4 3 3 0 0 1-5 0"/></Icon>,
  home:   (p) => <Icon {...p}><path d="M3 11l9-8 9 8M5 10v10h14V10"/></Icon>,
  clock:  (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Icon>,
  users:  (p) => <Icon {...p}><circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14.5 20c0-2.5 1.5-5 4-5s2.5 2.5 2.5 5"/></Icon>,
  user:   (p) => <Icon {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></Icon>,
  camera: (p) => <Icon {...p}><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/></Icon>,
  file:   (p) => <Icon {...p}><path d="M14 2H6v20h12V6z"/><path d="M14 2v4h4"/></Icon>,
  text:   (p) => <Icon {...p}><path d="M4 6h16M4 12h12M4 18h8"/></Icon>,
  mic:    (p) => <Icon {...p}><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></Icon>,
  info:   (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 8v.5"/></Icon>,
  check:  (p) => <Icon {...p}><path d="M4 12l5 5L20 6"/></Icon>,
  plus:   (p) => <Icon {...p}><path d="M12 5v14M5 12h14"/></Icon>,
  more:   (p) => <Icon {...p}><circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/></Icon>,
  paste:  (p) => <Icon {...p}><rect x="6" y="4" width="12" height="16" rx="2"/><path d="M9 4h6v3H9z" fill="currentColor" stroke="none"/></Icon>,
};

// ──────────────────────────────────────────────────────────────
// Shared shell — applies shadcn tokens + Aula primary override
// ──────────────────────────────────────────────────────────────
const Shell = ({ children, dark = false }) => (
  <div className={dark ? 'aula-shell dark' : 'aula-shell'} style={{
    width: '100%', height: '100%',
    background: 'var(--background)',
    color: 'var(--foreground)',
    fontFamily: 'var(--font-sans)',
    display: 'flex', flexDirection: 'column',
    overflow: 'hidden',
  }}>{children}</div>
);

// Status bar (compact, real-looking)
const StatusBar = ({ dark }) => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '14px 28px 6px', height: 44, flexShrink: 0,
    color: dark ? '#fff' : '#000',
  }}>
    <span style={{ fontWeight: 600, fontSize: 15, fontFamily: '-apple-system, "SF Pro", system-ui' }}>9:41</span>
    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      <svg width="17" height="11" viewBox="0 0 17 11"><g fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="0.6"/><rect x="4.5" y="5" width="3" height="6" rx="0.6"/><rect x="9" y="2.5" width="3" height="8.5" rx="0.6"/><rect x="13.5" y="0" width="3" height="11" rx="0.6"/></g></svg>
      <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor"><path d="M7.5 3c2 0 3.8.8 5.2 2l1-1A8.5 8.5 0 0 0 7.5 1 8.5 8.5 0 0 0 1.3 4l1 1A7.5 7.5 0 0 1 7.5 3z"/><path d="M7.5 6.2c1.2 0 2.3.4 3.2 1.2l1-1A6 6 0 0 0 7.5 4.7 6 6 0 0 0 3.3 6.4l1 1c.9-.8 2-1.2 3.2-1.2z"/><circle cx="7.5" cy="9.3" r="1.3"/></svg>
      <svg width="24" height="11" viewBox="0 0 24 11"><rect x="0.5" y="0.5" width="21" height="10" rx="3" stroke="currentColor" strokeOpacity="0.4" fill="none"/><rect x="2" y="2" width="18" height="7" rx="1.5" fill="currentColor"/><rect x="22.5" y="3.5" width="1.5" height="4" rx="0.5" fill="currentColor" opacity="0.4"/></svg>
    </div>
  </div>
);

// Bottom tab bar
const TabBar = ({ active = 'home' }) => {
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
          <button key={id} style={{
            background: 'none', border: 'none', padding: '6px 0',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            color: a ? 'var(--primary)' : 'var(--muted-foreground)',
            fontFamily: 'inherit', fontSize: 11, fontWeight: a ? 600 : 500,
            cursor: 'pointer',
          }}>
            <Ico size={22} strokeWidth={a ? 2.2 : 1.8} />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
};

// ──────────────────────────────────────────────────────────────
// PANTALLA 1 · Inicio
// ──────────────────────────────────────────────────────────────
const HomeScreen = () => (
  <Shell>
    <StatusBar />
    {/* Top bar */}
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '8px 20px 4px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 999,
          background: 'var(--secondary)', color: 'var(--secondary-foreground)',
          display: 'grid', placeItems: 'center', fontWeight: 600, fontSize: 13,
          border: '1px solid var(--border)',
        }}>MR</div>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span style={{ fontSize: 11, color: 'var(--muted-foreground)', fontWeight: 500 }}>Familia Ruiz</span>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Hola, María</span>
        </div>
      </div>
      <button style={iconBtn}><I.bell size={20} /></button>
    </div>

    {/* Scroll content */}
    <div style={{ flex: 1, overflow: 'auto', padding: '12px 20px 20px' }}>
      {/* Hero greeting */}
      <div style={{ padding: '12px 4px 18px' }}>
        <h1 style={{
          margin: 0, fontSize: 28, lineHeight: 1.15, fontWeight: 600,
          letterSpacing: '-0.02em',
        }}>¿En qué tarea<br/>te acompañamos hoy?</h1>
        <p style={{
          margin: '8px 0 0', fontSize: 14, color: 'var(--muted-foreground)',
          lineHeight: 1.5,
        }}>Te ayudo a entenderla — el ejercicio<br/>lo hace tu hijo.</p>
      </div>

      {/* Primary CTA — single biggest visual */}
      <button style={{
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

      {/* Secondary actions row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 10 }}>
        <SecondaryCard icon={I.timer} title="Rutina 5–10 min" hint="Repasar un tema" />
        <SecondaryCard icon={I.brain} title="Preguntar dudas" hint="Modo conversación" />
      </div>

      {/* Continuar — only shows if in-progress */}
      <SectionLabel>Continuar</SectionLabel>
      <button style={progressCard}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: 'oklch(0.95 0.04 270)',
            color: 'var(--primary)',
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

      {/* Reciente */}
      <SectionLabel rightLink="Ver todo">Reciente</SectionLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <RecentRow subject="Lengua · 3º Primaria" title="Comprensión lectora «El zorro»" when="Ayer" />
        <RecentRow subject="C. Naturales · 4º Primaria" title="El ciclo del agua" when="Lunes" />
      </div>
    </div>

    <TabBar active="home" />
  </Shell>
);

const iconBtn = {
  width: 36, height: 36, borderRadius: 999,
  background: 'var(--secondary)', border: '1px solid var(--border)',
  display: 'grid', placeItems: 'center',
  color: 'var(--foreground)', cursor: 'pointer',
};

const SecondaryCard = ({ icon: Ico, title, hint }) => (
  <button style={{
    background: 'var(--card)', color: 'var(--card-foreground)',
    border: '1px solid var(--border)', borderRadius: 14,
    padding: '14px', textAlign: 'left', cursor: 'pointer',
    display: 'flex', flexDirection: 'column', gap: 10,
    fontFamily: 'inherit',
  }}>
    <div style={{
      width: 32, height: 32, borderRadius: 8,
      background: 'var(--secondary)', display: 'grid', placeItems: 'center',
      color: 'var(--foreground)',
    }}><Ico size={18} /></div>
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ fontSize: 13, fontWeight: 600 }}>{title}</span>
      <span style={{ fontSize: 11, color: 'var(--muted-foreground)', marginTop: 1 }}>{hint}</span>
    </div>
  </button>
);

const SectionLabel = ({ children, rightLink }) => (
  <div style={{
    display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
    margin: '22px 4px 10px',
  }}>
    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--foreground)' }}>{children}</span>
    {rightLink && (
      <button style={{
        background: 'none', border: 'none', padding: 0,
        fontSize: 12, color: 'var(--muted-foreground)', fontWeight: 500,
        cursor: 'pointer', fontFamily: 'inherit',
      }}>{rightLink}</button>
    )}
  </div>
);

const progressCard = {
  width: '100%', background: 'var(--card)',
  border: '1px solid var(--border)', borderRadius: 14,
  padding: '12px 14px', display: 'flex',
  alignItems: 'center', justifyContent: 'space-between',
  cursor: 'pointer', fontFamily: 'inherit',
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

// ──────────────────────────────────────────────────────────────
// PANTALLA 2 · Cargar tarea
// ──────────────────────────────────────────────────────────────
const UploadScreen = () => (
  <Shell>
    <StatusBar />
    {/* Top nav */}
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '8px 16px 8px',
    }}>
      <button style={iconBtn}><I.back size={20} /></button>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>Cargar tarea</span>
        <span style={{ fontSize: 11, color: 'var(--muted-foreground)' }}>Paso 1 de 5</span>
      </div>
      <button style={{ ...iconBtn, background: 'transparent', border: 'none' }}>
        <span style={{ fontSize: 13, color: 'var(--muted-foreground)', fontWeight: 500 }}>Cancelar</span>
      </button>
    </div>

    {/* Step indicator */}
    <div style={{ padding: '0 20px 4px', display: 'flex', gap: 4 }}>
      {[true, false, false, false, false].map((on, i) => (
        <div key={i} style={{
          flex: 1, height: 3, borderRadius: 2,
          background: on ? 'var(--primary)' : 'var(--muted)',
        }}/>
      ))}
    </div>

    {/* Content */}
    <div style={{ flex: 1, overflow: 'auto', padding: '20px 20px 16px' }}>
      <h2 style={{
        margin: 0, fontSize: 22, fontWeight: 600,
        lineHeight: 1.2, letterSpacing: '-0.015em',
      }}>¿Cómo quieres compartir<br/>la tarea?</h2>
      <p style={{
        margin: '8px 0 20px', fontSize: 13, color: 'var(--muted-foreground)',
        lineHeight: 1.5,
      }}>Elige el formato más cómodo. Después<br/>podrás revisar antes de analizarla.</p>

      {/* 2×2 grid of input methods */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 10, marginBottom: 14,
      }}>
        <UploadTile icon={I.camera} title="Foto" hint="Apunta al cuaderno" featured />
        <UploadTile icon={I.file} title="Archivo" hint="PDF, imagen, doc" />
        <UploadTile icon={I.text} title="Escribir" hint="Pega o teclea" />
        <UploadTile icon={I.mic} title="Audio" hint="Léelo en voz alta" />
      </div>

      {/* Quick paste row */}
      <button style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 12,
        background: 'var(--card)', border: '1px dashed var(--border)',
        borderRadius: 12, padding: '12px 14px',
        cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
        color: 'var(--muted-foreground)',
      }}>
        <I.paste size={18} />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--foreground)' }}>Pegar desde el portapapeles</span>
          <span style={{ fontSize: 11 }}>Detectamos imagen o texto automáticamente</span>
        </div>
      </button>

      {/* Tip card */}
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

      {/* Recent uploads / drafts */}
      <SectionLabel rightLink="Limpiar">Borradores</SectionLabel>
      <button style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 12,
        background: 'var(--card)', border: '1px solid var(--border)',
        borderRadius: 12, padding: '10px 12px',
        cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 8,
          background: 'oklch(0.95 0.02 270)',
          display: 'grid', placeItems: 'center',
          color: 'var(--muted-foreground)',
        }}><I.camera size={20} /></div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Foto del cuaderno</span>
          <span style={{ fontSize: 11, color: 'var(--muted-foreground)', marginTop: 1 }}>Guardado hace 12 min · sin analizar</span>
        </div>
        <I.arrow size={16} style={{ color: 'var(--muted-foreground)' }} />
      </button>
    </div>

    {/* Bottom action */}
    <div style={{
      padding: '12px 20px 24px',
      borderTop: '1px solid var(--border)',
      background: 'var(--background)',
    }}>
      <button style={{
        width: '100%', height: 50,
        background: 'var(--muted)', color: 'var(--muted-foreground)',
        border: 'none', borderRadius: 12,
        fontSize: 15, fontWeight: 600,
        fontFamily: 'inherit', cursor: 'not-allowed',
      }}>Selecciona un método para continuar</button>
    </div>
  </Shell>
);

const UploadTile = ({ icon: Ico, title, hint, featured }) => (
  <button style={{
    background: featured ? 'var(--card)' : 'var(--card)',
    border: featured
      ? '1.5px solid var(--primary)'
      : '1px solid var(--border)',
    borderRadius: 14, padding: '18px 14px',
    display: 'flex', flexDirection: 'column', gap: 12,
    alignItems: 'flex-start', textAlign: 'left',
    cursor: 'pointer', fontFamily: 'inherit',
    position: 'relative',
    boxShadow: featured ? '0 0 0 4px oklch(0.35 0.13 270 / 0.08)' : 'none',
  }}>
    {featured && (
      <span style={{
        position: 'absolute', top: 10, right: 10,
        fontSize: 9, fontWeight: 600, letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: 'var(--primary)',
      }}>Recomendado</span>
    )}
    <div style={{
      width: 38, height: 38, borderRadius: 10,
      background: featured ? 'var(--primary)' : 'var(--secondary)',
      color: featured ? 'var(--primary-foreground)' : 'var(--foreground)',
      display: 'grid', placeItems: 'center',
    }}><Ico size={20} /></div>
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ fontSize: 14, fontWeight: 600 }}>{title}</span>
      <span style={{ fontSize: 11, color: 'var(--muted-foreground)', marginTop: 2 }}>{hint}</span>
    </div>
  </button>
);

// ──────────────────────────────────────────────────────────────
// Annotation card — describes structure / hierarchy / states
// ──────────────────────────────────────────────────────────────
const Annot = ({ children }) => (
  <div style={{
    width: '100%', height: '100%', overflow: 'auto',
    background: '#fffaf2',
    border: '1px solid oklch(0.9 0.04 80)',
    padding: '28px 30px', boxSizing: 'border-box',
    fontFamily: 'var(--font-sans)',
    color: 'oklch(0.2 0 0)',
    fontSize: 13, lineHeight: 1.55,
  }}>{children}</div>
);

const AnnotSection = ({ label, items, color = 'oklch(0.35 0.13 270)' }) => (
  <div style={{ marginBottom: 18 }}>
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      fontSize: 10, fontWeight: 600, letterSpacing: '0.08em',
      textTransform: 'uppercase', color,
      marginBottom: 8,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: color }}/>
      {label}
    </div>
    <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
      {items.map((it, i) => (
        <li key={i} style={{ display: 'grid', gridTemplateColumns: '14px 1fr', gap: 8 }}>
          <span style={{ color: 'oklch(0.6 0.04 80)', fontWeight: 600 }}>·</span>
          <span dangerouslySetInnerHTML={{ __html: it }}/>
        </li>
      ))}
    </ul>
  </div>
);

const HomeAnnot = () => (
  <Annot>
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: 'oklch(0.5 0.04 80)' }}>PANTALLA 01</div>
      <h3 style={{ margin: '4px 0 0', fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em' }}>Inicio</h3>
      <p style={{ margin: '6px 0 0', fontSize: 12, color: 'oklch(0.5 0.03 80)' }}>
        Punto de entrada diario. Resuelve <i>una sola pregunta</i>:
        ¿quieres ayudar con una tarea ahora?
      </p>
    </div>

    <AnnotSection label="Estructura" items={[
      '<b>Top bar</b> · contexto familiar + identidad del adulto + notificaciones.',
      '<b>Hero greeting</b> (28px) · pregunta abierta + promesa de no resolver.',
      '<b>CTA principal</b> · card oscuro full-width — único elemento de alto contraste.',
      '<b>Atajos secundarios</b> · 2 cards de menor jerarquía (rutina · dudas).',
      '<b>Continuar</b> · sólo aparece si hay tarea en curso (estado condicional).',
      '<b>Reciente</b> · últimas 2–3 tareas, con link «Ver todo».',
      '<b>Tab bar</b> · 4 destinos. Inicio · Historial · Familia · Yo.',
    ]} />

    <AnnotSection label="Jerarquía visual" color="oklch(0.4 0.1 145)" items={[
      'Una <b>sola</b> superficie con primario índigo — focaliza la mirada al CTA.',
      'Resto de cards son <b>neutros con borde de 1px</b> (shadcn pattern).',
      'Iconografía Lucide a <b>18–22px</b>; nunca acompaña al primario solo.',
      'Tipografía: Geist 28/22/14/11 · pesos 600/600/500/500.',
    ]} />

    <AnnotSection label="Microcopy" color="oklch(0.45 0.1 25)" items={[
      'Saludo personal: «Hola, María» (rol adulto, no estudiante).',
      'Promesa central: «Te ayudo a entenderla — el ejercicio lo hace tu hijo».',
      'Eyebrow del CTA: «EMPEZAR» · acción en infinitivo · sin signos.',
      'Hint del CTA enumera los 4 formatos para anticipar el siguiente paso.',
    ]} />

    <AnnotSection label="Elementos clicables" color="oklch(0.5 0.1 200)" items={[
      '🅰 Avatar/familia → cambio de perfil.',
      '🅱 Campana → bandeja de notificaciones.',
      '🅲 <b>CTA «Ayudar con una tarea»</b> → Pantalla 02 · Cargar tarea.',
      '🅳 Rutina 5–10 min → modo acompañamiento corto (Pantalla 07).',
      '🅴 Preguntar dudas → modo conversación directa.',
      '🅵 Card «Continuar» → retoma la última tarea en su paso 3/5.',
      '🅶 Filas «Reciente» → detalle de la tarea pasada.',
      '🅷 «Ver todo» → Historial (tab).',
    ]} />

    <AnnotSection label="Estados" color="oklch(0.45 0.04 80)" items={[
      '<b>Sin tareas</b>: oculta «Continuar» y «Reciente»; el hero ocupa más alto.',
      '<b>Primera vez</b>: el hint del CTA se convierte en mini-onboarding inline.',
      '<b>Múltiples hijos</b>: el avatar muestra selector → chip con nombre del niño/a bajo el saludo.',
      '<b>Notificación</b>: campana muestra punto índigo si hay sugerencia nueva.',
      'Press: el CTA pasa a <code style="background:rgba(0,0,0,.06);padding:1px 5px;border-radius:4px">opacity .85</code>; cards a <code style="background:rgba(0,0,0,.06);padding:1px 5px;border-radius:4px">bg-accent</code>.',
    ]} />

    <AnnotSection label="Navegación" color="oklch(0.4 0.06 300)" items={[
      'Esta pantalla es la <b>raíz del tab Inicio</b>. No tiene back.',
      'Salidas: CTA principal (push), atajos (push), tab bar (switch).',
      'Re-entrada desde otras pantallas via tab → scroll vuelve al top.',
    ]} />
  </Annot>
);

const UploadAnnot = () => (
  <Annot>
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: 'oklch(0.5 0.04 80)' }}>PANTALLA 02</div>
      <h3 style={{ margin: '4px 0 0', fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em' }}>Cargar tarea</h3>
      <p style={{ margin: '6px 0 0', fontSize: 12, color: 'oklch(0.5 0.03 80)' }}>
        Selector de formato. El usuario decide <i>cómo</i> entra la tarea;
        la captura real ocurre en la pantalla siguiente según el método.
      </p>
    </div>

    <AnnotSection label="Estructura" items={[
      '<b>Top nav</b> · back + título centrado + «Cancelar» a la derecha.',
      '<b>Step bar</b> · 5 segmentos, indicador del progreso del flujo de carga.',
      '<b>Pregunta</b> (22px) + <b>subtítulo</b> · contrato claro de qué pasa después.',
      '<b>Grid 2×2</b> de métodos de entrada (Foto recomendado).',
      '<b>Atajo «Pegar»</b> · card dashed para input rápido desde portapapeles.',
      '<b>Tip</b> · card cálido (amber suave) — recomendación, no error.',
      '<b>Borradores</b> · borradores no analizados (recoverable state).',
      '<b>Bottom action bar</b> · CTA persistente, deshabilitado hasta selección.',
    ]} />

    <AnnotSection label="Jerarquía visual" color="oklch(0.4 0.1 145)" items={[
      'Sólo <b>una</b> tile destacada — «Foto» como camino primario (80% de casos).',
      'Resto en card neutro · borde 1px · radius 14.',
      'El CTA inferior parte en estado <b>muted</b> para señalar que aún no es accionable.',
      'Step bar usa primario sólo en el segmento activo; resto en <code style="background:rgba(0,0,0,.06);padding:1px 5px;border-radius:4px">--muted</code>.',
    ]} />

    <AnnotSection label="Microcopy" color="oklch(0.45 0.1 25)" items={[
      'Título es una <b>pregunta</b>, no un imperativo («¿Cómo quieres compartir...?»).',
      'Hints describen el <b>resultado</b>, no la mecánica: «Apunta al cuaderno», «Léelo en voz alta».',
      'Tip apela a un caso real (varios apartados → varias capturas o PDF único).',
      'CTA deshabilitado <b>dice por qué</b>: «Selecciona un método para continuar».',
      'Cancelar (no ×) · evita lectura ambigua; el back va al Inicio, Cancelar también pero con descarte de borradores nuevos.',
    ]} />

    <AnnotSection label="Elementos clicables" color="oklch(0.5 0.1 200)" items={[
      '🅰 Back → Pantalla 01 (Inicio).',
      '🅱 Cancelar → confirmación si hay borrador sin guardar.',
      '🅲 Tile <b>Foto</b> → cámara nativa (Pantalla 02a · captura).',
      '🅳 Tile <b>Archivo</b> → file picker del sistema.',
      '🅴 Tile <b>Escribir</b> → editor de texto con plantillas («Léeme el enunciado...»).',
      '🅵 Tile <b>Audio</b> → grabadora con waveform en vivo.',
      '🅶 «Pegar» → detecta MIME (imagen / texto / URL) y enruta al previo correcto.',
      '🅷 Fila borrador → abre vista previa (Pantalla 03) sin re-capturar.',
      '🅸 CTA inferior → se habilita y rota a «Continuar» tras selección.',
    ]} />

    <AnnotSection label="Estados" color="oklch(0.45 0.04 80)" items={[
      '<b>Idle</b> (mostrado): ninguna tile seleccionada. CTA muted.',
      '<b>Seleccionado</b>: tile activa rota a borde primario + halo 4px; CTA pasa a primary «Continuar».',
      '<b>Permiso denegado</b> (cámara / micro): la tile muestra inline sheet «Activar acceso» con link a Ajustes.',
      '<b>Sin borradores</b>: oculta la sección «Borradores».',
      '<b>Carga desde share-sheet</b> externo: el sistema entra ya con un método pre-seleccionado y CTA activo.',
      '<b>Error de pegado</b> (clipboard vacío / formato raro): toast «No encontramos contenido para analizar».',
    ]} />

    <AnnotSection label="Navegación" color="oklch(0.4 0.06 300)" items={[
      'Entradas: CTA del Inicio · share-sheet del SO · push-to-action desde notificación.',
      'Salidas: 4 ramas según método → todas convergen en Pantalla 03 «Vista previa».',
      'Cancelar siempre regresa al Inicio limpiando estado temporal de carga.',
    ]} />
  </Annot>
);

Object.assign(window, {
  HomeScreen, UploadScreen, HomeAnnot, UploadAnnot,
});
