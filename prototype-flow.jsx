// prototype-flow.jsx — Aula · pantallas 3–8 (interactivo)

// ───────────── 03 · Vista previa ─────────────
const PreviewScreen = ({ go, data }) => {
  const method = data.method || 'photo';
  return (
    <Shell>
      <StatusBar />
      <TopBack title="Vista previa" step={2} total={5}
        onBack={() => go('upload')} onCancel={() => go('home')} />

      <div style={{ flex: 1, overflow: 'auto', padding: '18px 20px 16px' }}>
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: '-0.01em' }}>
          ¿Se entiende bien la tarea?
        </h2>
        <p style={{ margin: '6px 0 16px', fontSize: 13, color: 'var(--muted-foreground)' }}>
          Revisa antes de analizar. Puedes recortar o cargar de nuevo.
        </p>

        {/* Mock preview surface */}
        <div style={{
          position: 'relative',
          background: 'var(--card)', border: '1px solid var(--border)',
          borderRadius: 14, overflow: 'hidden',
          aspectRatio: '4 / 5', display: 'flex', alignItems: 'stretch',
        }}>
          {method === 'text' ? (
            <div style={{ padding: 18, fontSize: 13, color: 'var(--foreground)', lineHeight: 1.55 }}>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', color: 'var(--muted-foreground)', textTransform: 'uppercase', marginBottom: 8 }}>Texto pegado</div>
              <p style={{ margin: 0 }}>Calcula el resultado de las siguientes operaciones y explica cuál es el procedimiento que has seguido:</p>
              <ol style={{ marginTop: 10, paddingLeft: 20 }}>
                <li>2/3 + 1/6</li>
                <li>3/4 − 1/2</li>
                <li>5/8 × 2/3</li>
              </ol>
              <p style={{ marginTop: 10, fontStyle: 'italic', color: 'var(--muted-foreground)' }}>Después responde: ¿qué pasa cuando los denominadores son distintos?</p>
            </div>
          ) : method === 'audio' ? (
            <AudioPreview />
          ) : (
            <HomeworkSheet />
          )}

          {/* Detected chip */}
          <div style={{
            position: 'absolute', top: 12, left: 12,
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '4px 9px', background: 'rgba(255,255,255,0.92)',
            border: '1px solid var(--border)', borderRadius: 999,
            backdropFilter: 'blur(8px)',
            fontSize: 11, fontWeight: 500, color: 'var(--foreground)',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: 'oklch(0.55 0.18 145)' }}/>
            Detectado: {method === 'text' ? 'enunciado escrito' : method === 'audio' ? 'audio · 32s' : 'enunciado + 3 ejercicios'}
          </div>

          {/* Floating actions */}
          <div style={{
            position: 'absolute', bottom: 12, right: 12,
            display: 'flex', gap: 6,
          }}>
            <FloatBtn icon={I.crop} label="Recortar" />
            <FloatBtn icon={I.refresh} label="Rehacer" />
          </div>
        </div>

        {/* Meta */}
        <div style={{
          marginTop: 14,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '10px 12px', background: 'var(--secondary)',
          borderRadius: 10,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 6,
              background: 'var(--background)', display: 'grid', placeItems: 'center',
              color: 'var(--foreground)', border: '1px solid var(--border)',
            }}>
              {method === 'photo' ? <I.camera size={14} /> :
               method === 'file' ? <I.file size={14} /> :
               method === 'audio' ? <I.mic size={14} /> :
               <I.text size={14} />}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 12, fontWeight: 600 }}>
                {method === 'photo' && 'IMG_2412.jpg'}
                {method === 'file' && 'tarea_mates.pdf'}
                {method === 'audio' && 'grabacion.m4a'}
                {(method === 'text' || method === 'paste') && 'Texto · 142 palabras'}
              </span>
              <span style={{ fontSize: 10, color: 'var(--muted-foreground)' }}>Hace unos segundos</span>
            </div>
          </div>
          <button style={{
            background: 'none', border: 'none', padding: 4,
            cursor: 'pointer', color: 'var(--muted-foreground)',
          }}><I.more size={18} /></button>
        </div>

        {/* Add page */}
        <button style={{
          marginTop: 10, width: '100%',
          background: 'var(--card)', border: '1px dashed var(--border)',
          borderRadius: 10, padding: '12px 14px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          color: 'var(--muted-foreground)', fontSize: 13, fontWeight: 500,
          cursor: 'pointer', fontFamily: 'inherit',
        }}>
          <I.plus size={16} /> Añadir otra página
        </button>
      </div>

      <BottomCTA onClick={() => go('validating')}
        secondary={{ label: 'Volver a cargar', onClick: () => go('upload') }}>
        Analizar tarea
      </BottomCTA>
    </Shell>
  );
};

const FloatBtn = ({ icon: Ico, label }) => (
  <button style={{
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: '6px 12px', background: 'rgba(0,0,0,0.7)',
    color: '#fff', border: 'none', borderRadius: 999,
    backdropFilter: 'blur(8px)',
    fontSize: 12, fontWeight: 500, fontFamily: 'inherit',
    cursor: 'pointer',
  }}>
    <Ico size={14} /> {label}
  </button>
);

const HomeworkSheet = () => (
  <div style={{
    width: '100%', height: '100%',
    background: 'oklch(0.97 0.012 75)',
    padding: 26, boxSizing: 'border-box',
    fontFamily: '"Caveat", "Comic Sans MS", cursive',
    color: 'oklch(0.3 0.08 250)',
    backgroundImage:
      'repeating-linear-gradient(to bottom, transparent, transparent 27px, oklch(0.85 0.04 240 / 0.55) 28px)',
    backgroundPositionY: 50,
  }}>
    <div style={{
      fontSize: 13, fontFamily: 'var(--font-sans)',
      color: 'oklch(0.4 0.05 75)', fontWeight: 500,
      borderBottom: '1px dashed oklch(0.8 0.04 75)', paddingBottom: 6,
      display: 'flex', justifyContent: 'space-between',
    }}>
      <span>Matemáticas — Tema 6</span>
      <span>Fecha: ___ / ___</span>
    </div>
    <div style={{ marginTop: 18, fontSize: 22, lineHeight: 1.4 }}>
      <div style={{ fontWeight: 700, fontSize: 19 }}>Fracciones equivalentes</div>
      <div style={{ marginTop: 14, fontSize: 18 }}>1) Calcula <span style={{ textDecoration: 'underline' }}>2/3 + 1/6</span></div>
      <div style={{ marginTop: 14, fontSize: 18 }}>2) Calcula 3/4 − 1/2</div>
      <div style={{ marginTop: 14, fontSize: 18 }}>3) Calcula 5/8 × 2/3</div>
      <div style={{ marginTop: 22, fontSize: 16, color: 'oklch(0.45 0.12 30)' }}>* Explica el procedimiento.</div>
    </div>
  </div>
);

const AudioPreview = () => (
  <div style={{
    width: '100%', height: '100%',
    background: 'linear-gradient(180deg, oklch(0.97 0.02 270), oklch(0.94 0.04 270))',
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    gap: 18,
  }}>
    <div style={{
      width: 84, height: 84, borderRadius: 999,
      background: 'var(--primary)', color: 'var(--primary-foreground)',
      display: 'grid', placeItems: 'center',
      boxShadow: '0 12px 30px -8px oklch(0.35 0.13 270 / 0.5)',
    }}>
      <I.mic size={36} />
    </div>
    {/* waveform */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 3, height: 40 }}>
      {Array.from({ length: 32 }, (_, i) => {
        const h = 6 + Math.abs(Math.sin(i * 0.7) * 28) + (i % 3) * 4;
        return <div key={i} style={{
          width: 3, height: `${h}px`,
          background: i < 18 ? 'var(--primary)' : 'oklch(0.85 0.04 270)',
          borderRadius: 2,
        }}/>;
      })}
    </div>
    <div style={{ fontSize: 12, color: 'var(--muted-foreground)' }}>0:32 / 0:32</div>
  </div>
);

// ───────────── 04 · Validación ─────────────
const ValidatingScreen = ({ go }) => {
  const [step, setStep] = React.useState(0);
  const [variant, setVariant] = React.useState('ok'); // 'ok' | 'error'

  const steps = [
    { label: 'Leyendo la tarea', sub: 'Reconociendo texto y diagramas' },
    { label: 'Detectando contenido', sub: 'Identificando enunciado y ejercicios' },
    { label: 'Comprobando legibilidad', sub: 'Verificando que todo se vea bien' },
  ];

  React.useEffect(() => {
    if (variant === 'error') return;
    if (step < steps.length - 1) {
      const t = setTimeout(() => setStep(step + 1), 1100);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => go('context'), 1300);
    return () => clearTimeout(t);
  }, [step, variant]);

  if (variant === 'error') {
    return (
      <Shell>
        <StatusBar />
        <TopBack title="Validación" step={2} total={5}
          onBack={() => go('preview')} onCancel={() => go('home')} />

        <div style={{ flex: 1, padding: '40px 28px 20px', display: 'flex', flexDirection: 'column' }}>
          <div style={{
            width: 64, height: 64, borderRadius: 16,
            background: 'oklch(0.95 0.06 60)',
            color: 'oklch(0.55 0.16 60)',
            display: 'grid', placeItems: 'center', marginBottom: 20,
          }}><I.warn size={30} /></div>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em' }}>
            La tarea no se ve completa
          </h2>
          <p style={{ margin: '10px 0 0', fontSize: 14, color: 'var(--muted-foreground)', lineHeight: 1.5 }}>
            Detectamos el enunciado, pero <b>el ejercicio 3 está cortado</b>. Puedes recortar de nuevo o añadir una foto extra.
          </p>

          <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <ErrorTip label="Recorta para incluir todo el ejercicio" />
            <ErrorTip label="Sube otra foto del resto del cuaderno" />
            <ErrorTip label="Comprueba que haya buena luz" />
          </div>

          <div style={{ marginTop: 'auto' }}>
            <button onClick={() => setVariant('ok')} style={{
              width: '100%',
              background: 'transparent', color: 'var(--primary)',
              border: 'none', padding: '8px 0', marginTop: 12,
              fontSize: 12, fontWeight: 500, fontFamily: 'inherit', cursor: 'pointer',
            }}>↻ Simular validación correcta</button>
          </div>
        </div>

        <BottomCTA onClick={() => go('upload')}
          secondary={{ label: 'Continuar de todos modos', onClick: () => go('context') }}>
          Volver a cargar
        </BottomCTA>
      </Shell>
    );
  }

  return (
    <Shell>
      <StatusBar />
      <TopBack title="Validación" step={2} total={5}
        onBack={() => go('preview')} onCancel={() => go('home')} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 28px' }}>
        {/* Animated spinner ring */}
        <div style={{ position: 'relative', width: 96, height: 96, marginBottom: 26 }}>
          <svg width="96" height="96" viewBox="0 0 96 96" style={{ position: 'absolute', inset: 0 }}>
            <circle cx="48" cy="48" r="42" fill="none" stroke="var(--muted)" strokeWidth="4"/>
            <circle cx="48" cy="48" r="42" fill="none" stroke="var(--primary)" strokeWidth="4"
              strokeLinecap="round" strokeDasharray="60 200"
              style={{ transformOrigin: 'center', animation: 'aula-spin 1.4s linear infinite' }}/>
          </svg>
          <div style={{
            position: 'absolute', inset: 0, display: 'grid', placeItems: 'center',
            color: 'var(--primary)',
          }}>
            <I.sparkle size={32} />
          </div>
        </div>

        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em', textAlign: 'center' }}>
          Analizando la tarea
        </h2>
        <p style={{ margin: '8px 0 26px', fontSize: 13, color: 'var(--muted-foreground)', textAlign: 'center' }}>
          Tarda unos segundos. No cierres la app.
        </p>

        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {steps.map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px', background: 'var(--card)',
              border: '1px solid var(--border)', borderRadius: 12,
              opacity: i > step ? 0.5 : 1,
              transition: 'opacity 250ms',
            }}>
              <StepIcon state={i < step ? 'done' : i === step ? 'active' : 'pending'} />
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{s.label}</span>
                <span style={{ fontSize: 11, color: 'var(--muted-foreground)', marginTop: 1 }}>{s.sub}</span>
              </div>
            </div>
          ))}
        </div>

        <button onClick={() => setVariant('error')} style={{
          marginTop: 26, background: 'transparent', color: 'var(--muted-foreground)',
          border: 'none', padding: 6,
          fontSize: 11, fontFamily: 'inherit', cursor: 'pointer',
        }}>↻ Simular variante con error</button>
      </div>
    </Shell>
  );
};

const StepIcon = ({ state }) => {
  if (state === 'done') return (
    <div style={{
      width: 24, height: 24, borderRadius: 999,
      background: 'var(--primary)', color: 'var(--primary-foreground)',
      display: 'grid', placeItems: 'center',
    }}><I.check size={14} sw={3} /></div>
  );
  if (state === 'active') return (
    <div style={{
      width: 24, height: 24, borderRadius: 999,
      border: '2px solid var(--primary)',
      display: 'grid', placeItems: 'center',
      position: 'relative',
    }}>
      <div style={{
        width: 10, height: 10, borderRadius: 999,
        background: 'var(--primary)',
        animation: 'aula-pulse 1s ease-in-out infinite',
      }}/>
    </div>
  );
  return (
    <div style={{
      width: 24, height: 24, borderRadius: 999,
      border: '2px solid var(--border)',
    }}/>
  );
};

const ErrorTip = ({ label }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '10px 12px', background: 'var(--card)',
    border: '1px solid var(--border)', borderRadius: 10,
    fontSize: 13,
  }}>
    <div style={{ color: 'oklch(0.55 0.16 60)' }}>·</div>
    <span>{label}</span>
  </div>
);

// ───────────── 05 · Contexto académico ─────────────
const ContextScreen = ({ go, data, setData }) => {
  const [course, setCourse] = React.useState(data.course || '4p');
  const [subject, setSubject] = React.useState(data.subject || 'mates');
  const [goal, setGoal] = React.useState(data.goal || null);

  const ready = course && subject && goal;
  const onContinue = () => {
    setData({ ...data, course, subject, goal });
    go('guide');
  };

  return (
    <Shell>
      <StatusBar />
      <TopBack title="Contexto" step={3} total={5}
        onBack={() => go('preview')} onCancel={() => go('home')} />

      <div style={{ flex: 1, overflow: 'auto', padding: '18px 20px 16px' }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: '-0.015em', lineHeight: 1.2 }}>
          Cuéntanos un poco más
        </h2>
        <p style={{ margin: '8px 0 22px', fontSize: 13, color: 'var(--muted-foreground)', lineHeight: 1.5 }}>
          Adaptamos la explicación al curso y al objetivo de tu hijo.
        </p>

        {/* Course */}
        <FieldLabel>Curso o edad</FieldLabel>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            ['1p', '1º Prim'], ['2p', '2º Prim'], ['3p', '3º Prim'],
            ['4p', '4º Prim'], ['5p', '5º Prim'], ['6p', '6º Prim'],
            ['1eso', '1º ESO'],
          ].map(([id, label]) => (
            <Chip key={id} active={course === id} onClick={() => setCourse(id)}>{label}</Chip>
          ))}
        </div>

        {/* Subject */}
        <FieldLabel>Asignatura</FieldLabel>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            ['mates', 'Matemáticas', '➗'],
            ['lengua', 'Lengua', '✎'],
            ['naturales', 'C. Naturales', '◐'],
            ['sociales', 'C. Sociales', '◇'],
            ['ingles', 'Inglés', 'A'],
            ['otra', 'Otra…', '+'],
          ].map(([id, label, glyph]) => (
            <SubjectChip key={id} active={subject === id} onClick={() => setSubject(id)}
              glyph={glyph} label={label} />
          ))}
        </div>

        {/* Goal */}
        <FieldLabel>¿Qué tipo de ayuda buscas?</FieldLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            ['entender', 'Entender el enunciado', 'Explicar de qué va la tarea.'],
            ['pasos', 'Acompañar paso a paso', 'Guiar sin dar la respuesta.'],
            ['repasar', 'Repasar el tema', 'Rutina corta de 5–10 min.'],
            ['verificar', 'Verificar la respuesta', 'Comprobar si lo ha resuelto bien.'],
          ].map(([id, title, sub]) => (
            <GoalRow key={id} active={goal === id} onClick={() => setGoal(id)}
              title={title} sub={sub} />
          ))}
        </div>

        <div style={{ height: 12 }}/>
      </div>

      <BottomCTA disabled={!ready} onClick={onContinue}
        hint={ready ? null : 'Selecciona curso, asignatura y objetivo'}>
        Generar guía
      </BottomCTA>
    </Shell>
  );
};

const FieldLabel = ({ children }) => (
  <div style={{ fontSize: 12, fontWeight: 600, margin: '18px 0 10px', color: 'var(--foreground)' }}>{children}</div>
);
const Chip = ({ active, onClick, children }) => (
  <button onClick={onClick} style={{
    padding: '8px 13px', borderRadius: 999,
    background: active ? 'var(--primary)' : 'var(--card)',
    color: active ? 'var(--primary-foreground)' : 'var(--foreground)',
    border: active ? '1px solid var(--primary)' : '1px solid var(--border)',
    fontSize: 12, fontWeight: 500, fontFamily: 'inherit', cursor: 'pointer',
    transition: 'all 150ms',
  }}>{children}</button>
);
const SubjectChip = ({ active, glyph, label, onClick }) => (
  <button onClick={onClick} style={{
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '12px 12px', borderRadius: 12,
    background: active ? 'oklch(0.97 0.03 270)' : 'var(--card)',
    border: active ? '1.5px solid var(--primary)' : '1px solid var(--border)',
    boxShadow: active ? '0 0 0 4px oklch(0.35 0.13 270 / 0.08)' : 'none',
    fontFamily: 'inherit', cursor: 'pointer', textAlign: 'left',
  }}>
    <span style={{
      width: 28, height: 28, borderRadius: 8,
      background: active ? 'var(--primary)' : 'var(--secondary)',
      color: active ? 'var(--primary-foreground)' : 'var(--foreground)',
      display: 'grid', placeItems: 'center',
      fontSize: 14, fontWeight: 600,
    }}>{glyph}</span>
    <span style={{ fontSize: 13, fontWeight: 600 }}>{label}</span>
  </button>
);
const GoalRow = ({ active, title, sub, onClick }) => (
  <button onClick={onClick} style={{
    display: 'flex', alignItems: 'center', gap: 12,
    padding: '14px 14px', borderRadius: 12,
    background: active ? 'oklch(0.97 0.03 270)' : 'var(--card)',
    border: active ? '1.5px solid var(--primary)' : '1px solid var(--border)',
    boxShadow: active ? '0 0 0 4px oklch(0.35 0.13 270 / 0.08)' : 'none',
    fontFamily: 'inherit', cursor: 'pointer', textAlign: 'left',
  }}>
    <span style={{
      width: 20, height: 20, borderRadius: 999,
      border: '2px solid ' + (active ? 'var(--primary)' : 'var(--border)'),
      display: 'grid', placeItems: 'center', flexShrink: 0,
    }}>
      {active && <span style={{ width: 9, height: 9, borderRadius: 999, background: 'var(--primary)' }}/>}
    </span>
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ fontSize: 14, fontWeight: 600 }}>{title}</span>
      <span style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 2 }}>{sub}</span>
    </div>
  </button>
);

// ───────────── 06 · Guía principal ─────────────
const GuideScreen = ({ go, data }) => {
  const [tab, setTab] = React.useState('explica');
  const tabs = [
    ['explica', 'Explicación'],
    ['pasos', 'Pasos'],
    ['preguntas', 'Preguntas'],
    ['pistas', 'Pistas'],
  ];

  return (
    <Shell>
      <StatusBar />
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '8px 16px',
      }}>
        <button onClick={() => go('context')} style={iconBtn}><I.back size={20} /></button>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Tu guía</span>
          <span style={{ fontSize: 11, color: 'var(--muted-foreground)' }}>Matemáticas · 4º Prim</span>
        </div>
        <button style={iconBtn}><I.bookmark size={18} /></button>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '14px 20px 16px' }}>
        {/* Task summary card */}
        <div style={{
          padding: 16, background: 'var(--card)',
          border: '1px solid var(--border)', borderRadius: 14,
          display: 'flex', flexDirection: 'column', gap: 10,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 9,
              background: 'oklch(0.95 0.04 270)', color: 'var(--primary)',
              display: 'grid', placeItems: 'center',
            }}><I.book size={18} /></div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 11, color: 'var(--muted-foreground)', fontWeight: 500 }}>Tarea detectada</span>
              <span style={{ fontSize: 14, fontWeight: 600 }}>Fracciones equivalentes</span>
            </div>
          </div>
          <div style={{
            padding: '10px 12px', background: 'var(--secondary)',
            borderRadius: 8, fontSize: 12, lineHeight: 1.55,
            color: 'var(--foreground)',
          }}>
            Resolver 3 operaciones con fracciones de denominadores distintos y explicar el procedimiento.
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <Tag>~15 min</Tag>
            <Tag>3 ejercicios</Tag>
            <Tag>Procedimiento</Tag>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          marginTop: 18, display: 'flex',
          background: 'var(--muted)', borderRadius: 10,
          padding: 4,
        }}>
          {tabs.map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              flex: 1, padding: '8px 4px',
              background: tab === id ? 'var(--background)' : 'transparent',
              color: tab === id ? 'var(--foreground)' : 'var(--muted-foreground)',
              border: 'none', borderRadius: 8,
              fontSize: 12, fontWeight: 600, fontFamily: 'inherit',
              cursor: 'pointer',
              boxShadow: tab === id ? 'var(--shadow-xs)' : 'none',
              transition: 'all 150ms',
            }}>{label}</button>
          ))}
        </div>

        {/* Tab content */}
        <div style={{ marginTop: 16 }}>
          {tab === 'explica' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <GuideCard kicker="Idea principal">
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55 }}>
                  Para <b>sumar o restar fracciones con denominadores distintos</b>, primero hay que encontrar un <b>denominador común</b>. Luego se opera solo con los numeradores.
                </p>
              </GuideCard>
              <GuideCard kicker="En palabras de un niño">
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, fontStyle: 'italic', color: 'var(--muted-foreground)' }}>
                  «Imagina que tienes trozos de tartas distintas. Para juntarlas, primero las tienes que cortar igual.»
                </p>
              </GuideCard>
              <GuideCard kicker="Lo que ya saben en 4º">
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }}>
                  <li>Identificar numerador y denominador.</li>
                  <li>Encontrar el mínimo común múltiplo de números pequeños.</li>
                  <li>Multiplicar y dividir hasta 100.</li>
                </ul>
              </GuideCard>
            </div>
          )}

          {tab === 'pasos' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                ['Mira los denominadores', 'En 2/3 + 1/6, ¿son iguales o distintos?'],
                ['Busca un denominador común', 'El 6 sirve: 3 cabe en 6, y 6 también.'],
                ['Convierte cada fracción', '2/3 se vuelve 4/6. 1/6 se queda igual.'],
                ['Suma o resta los numeradores', '4/6 + 1/6 = 5/6. El denominador no cambia.'],
                ['Simplifica si puedes', '5/6 ya está en su forma más simple.'],
              ].map(([t, s], i) => (
                <div key={i} style={{
                  display: 'flex', gap: 12,
                  padding: 14, background: 'var(--card)',
                  border: '1px solid var(--border)', borderRadius: 12,
                }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: 999,
                    background: 'var(--primary)', color: 'var(--primary-foreground)',
                    display: 'grid', placeItems: 'center',
                    fontSize: 12, fontWeight: 600, flexShrink: 0,
                  }}>{i + 1}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{t}</span>
                    <span style={{ fontSize: 12, color: 'var(--muted-foreground)', lineHeight: 1.5 }}>{s}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'preguntas' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--muted-foreground)' }}>
                Preguntas para hacer a tu hijo. <b>Tú lees, él responde.</b>
              </p>
              {[
                '¿Los denominadores son iguales o distintos?',
                '¿Qué número podría servir como denominador común?',
                'Si 2/3 se transforma, ¿en qué se convierte?',
                '¿Qué tendrías que hacer con los numeradores ahora?',
                '¿Se puede simplificar el resultado? ¿Cómo lo sabes?',
              ].map((q, i) => (
                <div key={i} style={{
                  padding: '12px 14px', background: 'var(--card)',
                  border: '1px solid var(--border)', borderRadius: 12,
                  fontSize: 13, fontWeight: 500, lineHeight: 1.5,
                  display: 'flex', alignItems: 'flex-start', gap: 10,
                }}>
                  <span style={{ color: 'var(--primary)', fontWeight: 700 }}>Q{i + 1}</span>
                  <span>{q}</span>
                </div>
              ))}
            </div>
          )}

          {tab === 'pistas' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <HintBlock level="Suave"
                text="Recuerda: las fracciones se pueden ‘ampliar’ multiplicando arriba y abajo por el mismo número." />
              <HintBlock level="Media"
                text="Prueba a multiplicar 2/3 por 2/2. ¿En qué se convierte?" />
              <HintBlock level="Fuerte"
                text="Si te quedas atascado, dibuja una tarta dividida en 6 trozos. Pinta 4 trozos en un color y 1 en otro." />
            </div>
          )}
        </div>
      </div>

      <BottomCTA onClick={() => go('companion-chat')}
        secondary={{ label: 'Modo rutina (5–10 min)', onClick: () => go('companion-routine') }}>
        Empezar acompañamiento
      </BottomCTA>
    </Shell>
  );
};

const Tag = ({ children }) => (
  <span style={{
    fontSize: 10, fontWeight: 600, padding: '3px 8px',
    background: 'var(--secondary)', color: 'var(--secondary-foreground)',
    borderRadius: 999, letterSpacing: '0.01em',
  }}>{children}</span>
);
const GuideCard = ({ kicker, children }) => (
  <div style={{
    padding: 14, background: 'var(--card)',
    border: '1px solid var(--border)', borderRadius: 12,
  }}>
    <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--primary)',
      letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>{kicker}</div>
    {children}
  </div>
);
const HintBlock = ({ level, text }) => {
  const [open, setOpen] = React.useState(level === 'Suave');
  const color = level === 'Suave' ? 'oklch(0.55 0.13 145)' :
                level === 'Media' ? 'oklch(0.55 0.14 80)' :
                'oklch(0.55 0.15 30)';
  return (
    <button onClick={() => setOpen(!open)} style={{
      width: '100%', textAlign: 'left',
      padding: 14, background: 'var(--card)',
      border: '1px solid var(--border)', borderRadius: 12,
      cursor: 'pointer', fontFamily: 'inherit',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{
          width: 8, height: 8, borderRadius: 999, background: color,
        }}/>
        <span style={{ fontSize: 11, fontWeight: 600, color,
          letterSpacing: '0.06em', textTransform: 'uppercase' }}>Pista · {level}</span>
        <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--muted-foreground)' }}>
          {open ? '−' : '+'}
        </span>
      </div>
      {open && (
        <p style={{ margin: '8px 0 0', fontSize: 13, lineHeight: 1.5 }}>{text}</p>
      )}
    </button>
  );
};

// ───────────── 07a · Acompañamiento (chat) ─────────────
const CompanionChatScreen = ({ go }) => {
  const initial = [
    { who: 'a', text: 'Vamos paso a paso. Empecemos con el primero: 2/3 + 1/6.' },
    { who: 'a', text: 'Mira los denominadores. ¿Son iguales o distintos?' },
  ];
  const [msgs, setMsgs] = React.useState(initial);
  const [input, setInput] = React.useState('');
  const scrollRef = React.useRef(null);

  const responses = {
    'distintos': [
      { who: 'u', text: 'Distintos.' },
      { who: 'a', text: '¡Bien visto! Como son distintos, necesitamos un denominador común. Pregúntale: ¿qué número podría servir tanto para 3 como para 6?' },
    ],
    'no se': [
      { who: 'u', text: 'No lo sé…' },
      { who: 'a', text: 'Tranqui. Te dejo una pista: piensa en la tabla del 3 y la tabla del 6. ¿En qué número se encuentran?' },
    ],
    '6': [
      { who: 'u', text: 'El 6.' },
      { who: 'a', text: '¡Exacto! 6 sirve como denominador común. Ahora hay que convertir 2/3 para que tenga ese denominador. ¿Por cuánto multiplicamos?' },
    ],
  };

  React.useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [msgs]);

  const send = (txt) => {
    const key = txt.toLowerCase().trim();
    const seq = responses[key] || [
      { who: 'u', text: txt },
      { who: 'a', text: 'Buena respuesta. Recuerda: lo importante no es la respuesta, sino el procedimiento. ¿Puedes explicar cómo lo has pensado?' },
    ];
    setMsgs([...msgs, ...seq]);
    setInput('');
  };

  const suggestions = ['Distintos', 'No sé', '6', 'Dame una pista'];

  return (
    <Shell>
      <StatusBar />
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '8px 16px',
        borderBottom: '1px solid var(--border)',
      }}>
        <button onClick={() => go('guide')} style={iconBtn}><I.back size={20} /></button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 999,
            background: 'var(--primary)', color: 'var(--primary-foreground)',
            display: 'grid', placeItems: 'center',
          }}><I.sparkle size={14} /></div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Acompañamiento</span>
            <span style={{ fontSize: 10, color: 'var(--muted-foreground)' }}>Ejercicio 1 de 3</span>
          </div>
        </div>
        <button onClick={() => go('success')} style={{
          ...iconBtn, width: 'auto', padding: '0 12px',
          fontSize: 12, fontWeight: 600, color: 'var(--primary)',
        }}>Terminar</button>
      </div>

      <div ref={scrollRef} style={{ flex: 1, overflow: 'auto', padding: '16px 16px 12px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {msgs.map((m, i) => <Bubble key={i} who={m.who} text={m.text} />)}
        </div>
      </div>

      {/* Quick replies */}
      <div style={{ padding: '0 16px 10px', display: 'flex', gap: 6, overflowX: 'auto' }}>
        {suggestions.map((s, i) => (
          <button key={i} onClick={() => send(s)} style={{
            flexShrink: 0,
            padding: '7px 12px', background: 'var(--card)',
            border: '1px solid var(--border)', borderRadius: 999,
            fontSize: 12, fontWeight: 500, color: 'var(--foreground)',
            fontFamily: 'inherit', cursor: 'pointer',
          }}>{s}</button>
        ))}
      </div>

      {/* Input */}
      <div style={{
        padding: '8px 12px 24px',
        borderTop: '1px solid var(--border)',
        background: 'var(--background)',
        display: 'flex', gap: 8, alignItems: 'center',
      }}>
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', gap: 8,
          padding: '8px 14px', background: 'var(--card)',
          border: '1px solid var(--border)', borderRadius: 999,
        }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && input.trim() && send(input)}
            placeholder="Escribe la respuesta del niño…"
            style={{
              flex: 1, border: 'none', background: 'transparent', outline: 'none',
              fontSize: 13, fontFamily: 'inherit', color: 'var(--foreground)',
            }}
          />
          <button style={{
            background: 'none', border: 'none', padding: 2,
            color: 'var(--muted-foreground)', cursor: 'pointer',
          }}><I.mic size={18} /></button>
        </div>
        <button onClick={() => input.trim() && send(input)} style={{
          width: 40, height: 40, borderRadius: 999,
          background: input.trim() ? 'var(--primary)' : 'var(--muted)',
          color: input.trim() ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
          border: 'none', display: 'grid', placeItems: 'center',
          cursor: input.trim() ? 'pointer' : 'not-allowed',
        }}><I.send size={16} /></button>
      </div>
    </Shell>
  );
};

const Bubble = ({ who, text }) => (
  <div style={{
    display: 'flex', justifyContent: who === 'u' ? 'flex-end' : 'flex-start',
  }}>
    {who === 'a' && (
      <div style={{
        width: 24, height: 24, borderRadius: 999,
        background: 'var(--primary)', color: 'var(--primary-foreground)',
        display: 'grid', placeItems: 'center', marginRight: 8, flexShrink: 0,
        alignSelf: 'flex-end',
      }}><I.sparkle size={12} /></div>
    )}
    <div style={{
      maxWidth: '80%',
      padding: '10px 14px',
      borderRadius: who === 'u' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
      background: who === 'u' ? 'var(--primary)' : 'var(--card)',
      color: who === 'u' ? 'var(--primary-foreground)' : 'var(--foreground)',
      border: who === 'u' ? 'none' : '1px solid var(--border)',
      fontSize: 13, lineHeight: 1.5,
    }}>{text}</div>
  </div>
);

// ───────────── 07b · Acompañamiento (rutina) ─────────────
const CompanionRoutineScreen = ({ go }) => {
  const cards = [
    { kicker: 'Calentamiento · 1 min', title: 'Recordemos qué es una fracción',
      body: 'Una fracción tiene dos partes: arriba el numerador (lo que tienes), abajo el denominador (en cuántos trozos has dividido).' },
    { kicker: 'Idea clave · 2 min', title: 'Denominador común',
      body: 'Cuando los denominadores son distintos, hay que igualarlos antes de sumar o restar.' },
    { kicker: 'Práctica guiada · 4 min', title: 'Hagamos 2/3 + 1/6 juntos',
      body: 'Multiplicamos arriba y abajo de 2/3 por 2 → 4/6. Ahora 4/6 + 1/6 = 5/6.' },
    { kicker: 'Cierre · 1 min', title: 'En tus palabras',
      body: 'Pídele al niño que te explique cómo lo haría con 3/4 + 1/8.' },
  ];
  const [i, setI] = React.useState(0);
  const [seconds, setSeconds] = React.useState(0);

  React.useEffect(() => {
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);
  const total = seconds;
  const m = Math.floor(total / 60), s = total % 60;
  const card = cards[i];

  return (
    <Shell>
      <StatusBar />
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '8px 16px',
      }}>
        <button onClick={() => go('guide')} style={iconBtn}><I.back size={20} /></button>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Rutina</span>
          <span style={{ fontSize: 11, color: 'var(--muted-foreground)' }}>
            {`${m}:${String(s).padStart(2, '0')}`} / 5:00
          </span>
        </div>
        <button onClick={() => go('success')} style={{
          ...iconBtn, width: 'auto', padding: '0 12px',
          fontSize: 12, fontWeight: 600, color: 'var(--primary)',
        }}>Terminar</button>
      </div>

      {/* Progress dots */}
      <div style={{ padding: '8px 20px', display: 'flex', gap: 6, justifyContent: 'center' }}>
        {cards.map((_, k) => (
          <div key={k} style={{
            width: k === i ? 24 : 8, height: 8, borderRadius: 999,
            background: k <= i ? 'var(--primary)' : 'var(--muted)',
            transition: 'all 250ms',
          }}/>
        ))}
      </div>

      <div style={{ flex: 1, padding: '20px 20px 16px', display: 'flex', flexDirection: 'column' }}>
        <div key={i} style={{
          flex: 1, padding: 24,
          background: 'oklch(0.97 0.02 270)',
          border: '1px solid oklch(0.9 0.04 270)',
          borderRadius: 18,
          display: 'flex', flexDirection: 'column',
          animation: 'aula-enter 280ms cubic-bezier(.2,.7,.3,1) both',
        }}>
          <div style={{
            fontSize: 10, fontWeight: 600, letterSpacing: '0.08em',
            textTransform: 'uppercase', color: 'var(--primary)',
            marginBottom: 12,
          }}>{card.kicker}</div>
          <h3 style={{ margin: 0, fontSize: 22, fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.01em' }}>
            {card.title}
          </h3>
          <p style={{ margin: '14px 0 0', fontSize: 14, lineHeight: 1.55, color: 'var(--foreground)' }}>
            {card.body}
          </p>

          {i === cards.length - 1 && (
            <div style={{
              marginTop: 'auto', padding: '12px 14px',
              background: 'var(--background)', border: '1px solid var(--border)',
              borderRadius: 12, fontSize: 12, color: 'var(--muted-foreground)',
              lineHeight: 1.55,
            }}>
              <b style={{ color: 'var(--foreground)' }}>Tip para el adulto:</b> deja que el niño se atasque un poco antes de dar la pista. Frustración baja = aprendizaje.
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <button onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0} style={{
            flex: 1, height: 48, borderRadius: 12,
            background: 'transparent', color: i === 0 ? 'var(--muted-foreground)' : 'var(--foreground)',
            border: '1px solid var(--border)',
            fontSize: 14, fontWeight: 600, fontFamily: 'inherit',
            cursor: i === 0 ? 'not-allowed' : 'pointer',
          }}>Anterior</button>
          <button onClick={() => i < cards.length - 1 ? setI(i + 1) : go('success')} style={{
            flex: 2, height: 48, borderRadius: 12,
            background: 'var(--primary)', color: 'var(--primary-foreground)',
            border: 'none', fontSize: 14, fontWeight: 600,
            fontFamily: 'inherit', cursor: 'pointer',
            boxShadow: '0 6px 16px -6px oklch(0.35 0.13 270 / 0.5)',
          }}>{i < cards.length - 1 ? 'Siguiente' : 'Terminar rutina'}</button>
        </div>
      </div>
    </Shell>
  );
};

// ───────────── 08 · Éxito / cierre ─────────────
const SuccessScreen = ({ go, data }) => {
  const [reaction, setReaction] = React.useState(null);
  return (
    <Shell>
      <StatusBar />
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
        padding: '8px 16px',
      }}>
        <button onClick={() => go('home')} style={iconBtn}><I.close size={20} /></button>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '20px 24px 16px', display: 'flex', flexDirection: 'column' }}>
        {/* Success badge */}
        <div style={{
          width: 76, height: 76, borderRadius: 22,
          background: 'oklch(0.94 0.08 145)',
          color: 'oklch(0.45 0.16 145)',
          display: 'grid', placeItems: 'center',
          alignSelf: 'flex-start',
          animation: 'aula-bounce 600ms cubic-bezier(.2,.9,.3,1.4) both',
        }}><I.checkc size={38} /></div>

        <h1 style={{ margin: '20px 0 0', fontSize: 30, fontWeight: 600, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
          ¡Lo habéis<br/>hecho juntos!
        </h1>
        <p style={{ margin: '10px 0 0', fontSize: 14, color: 'var(--muted-foreground)', lineHeight: 1.5 }}>
          La tarea quedó comprendida y trabajada paso a paso. Aquí tienes un resumen.
        </p>

        {/* Resumen */}
        <div style={{
          marginTop: 22, padding: 16,
          background: 'var(--card)', border: '1px solid var(--border)',
          borderRadius: 14,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: 'oklch(0.95 0.04 270)', color: 'var(--primary)',
              display: 'grid', placeItems: 'center',
            }}><I.book size={18} /></div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 11, color: 'var(--muted-foreground)' }}>Matemáticas · 4º Prim</span>
              <span style={{ fontSize: 14, fontWeight: 600 }}>Fracciones equivalentes</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            <Stat label="Tiempo" value="12 min" />
            <Stat label="Pasos" value="5/5" />
            <Stat label="Pistas" value="2" />
          </div>
        </div>

        {/* Reacción */}
        <div style={{ marginTop: 18 }}>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 10 }}>¿Cómo fue la sesión?</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[
              ['great', '😄', 'Genial'],
              ['ok', '🙂', 'Bien'],
              ['hard', '😕', 'Costó'],
              ['stuck', '😣', 'Atascados'],
            ].map(([id, emoji, label]) => (
              <button key={id} onClick={() => setReaction(id)} style={{
                flex: 1, padding: '10px 4px', background: reaction === id ? 'oklch(0.95 0.04 270)' : 'var(--card)',
                border: reaction === id ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                borderRadius: 12, fontFamily: 'inherit', cursor: 'pointer',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
              }}>
                <span style={{ fontSize: 22 }}>{emoji}</span>
                <span style={{ fontSize: 10, fontWeight: 500, color: 'var(--muted-foreground)' }}>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Acciones secundarias */}
        <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <ActionCard icon={I.share} label="Compartir con profe" />
          <ActionCard icon={I.bookmark} label="Guardar como plantilla" />
        </div>

        <div style={{ height: 16 }}/>
      </div>

      {/* Bottom */}
      <div style={{
        padding: '12px 20px 24px',
        borderTop: '1px solid var(--border)',
        background: 'var(--background)',
        display: 'flex', flexDirection: 'column', gap: 8,
      }}>
        <button onClick={() => go('upload')} style={{
          width: '100%', height: 50,
          background: 'var(--primary)', color: 'var(--primary-foreground)',
          border: 'none', borderRadius: 12,
          fontSize: 15, fontWeight: 600,
          fontFamily: 'inherit', cursor: 'pointer',
          boxShadow: '0 6px 20px -8px oklch(0.35 0.13 270 / 0.5)',
        }}>Cargar otra tarea</button>
        <button onClick={() => go('home')} style={{
          width: '100%', height: 44,
          background: 'transparent', color: 'var(--muted-foreground)',
          border: 'none', fontSize: 13, fontWeight: 500,
          fontFamily: 'inherit', cursor: 'pointer',
        }}>Volver al inicio</button>
      </div>
    </Shell>
  );
};

const Stat = ({ label, value }) => (
  <div style={{
    padding: '10px 8px', background: 'var(--secondary)',
    borderRadius: 8, textAlign: 'center',
  }}>
    <div style={{ fontSize: 16, fontWeight: 600 }}>{value}</div>
    <div style={{ fontSize: 10, color: 'var(--muted-foreground)', marginTop: 2 }}>{label}</div>
  </div>
);
const ActionCard = ({ icon: Ico, label }) => (
  <button style={{
    padding: '14px 12px', background: 'var(--card)',
    border: '1px solid var(--border)', borderRadius: 12,
    display: 'flex', alignItems: 'center', gap: 10,
    fontFamily: 'inherit', cursor: 'pointer', textAlign: 'left',
  }}>
    <div style={{
      width: 32, height: 32, borderRadius: 8,
      background: 'var(--secondary)', color: 'var(--foreground)',
      display: 'grid', placeItems: 'center',
    }}><Ico size={16} /></div>
    <span style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.3 }}>{label}</span>
  </button>
);

Object.assign(window, {
  PreviewScreen, ValidatingScreen, ContextScreen,
  GuideScreen, CompanionChatScreen, CompanionRoutineScreen, SuccessScreen,
});
