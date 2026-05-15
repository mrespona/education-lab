// app.jsx - Aula as a standalone web app.

const INITIAL_DATA = {
  method: null,
  course: '4p',
  subject: 'mates',
  goal: null,
};

function App() {
  const [screen, setScreen] = React.useState('home');
  const [data, setData] = React.useState(INITIAL_DATA);
  const [animKey, setAnimKey] = React.useState(0);

  const go = (next) => {
    setScreen(next);
    setAnimKey((key) => key + 1);
  };

  const screens = {
    home: <HomeScreen go={go} />,
    upload: <UploadScreen go={go} data={data} setData={setData} />,
    preview: <PreviewScreen go={go} data={data} />,
    validating: <ValidatingScreen go={go} />,
    context: <ContextScreen go={go} data={data} setData={setData} />,
    guide: <GuideScreen go={go} data={data} />,
    'companion-chat': <CompanionChatScreen go={go} />,
    'companion-routine': <CompanionRoutineScreen go={go} />,
    success: <SuccessScreen go={go} data={data} />,
  };

  return (
    <main className="app-root">
      <div className="app-screen" data-screen={screen}>
        <div key={animKey} className="screen-anim">
          {screens[screen] || screens.home}
        </div>
      </div>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
