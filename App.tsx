
import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';

// Game Data Definition
interface Game {
  id: string;
  title: string;
  url: string;
  description: string;
  thumbnailText: string;
}

const GAMES: Game[] = [
  {
    id: 'slope',
    title: 'SLOPE UNBLOCKED',
    url: 'https://unblocked-games.s3.amazonaws.com/slope.html',
    description: 'The ultimate speed game. Avoid obstacles and stay on the track.',
    thumbnailText: 'SLOPE'
  },
  {
    id: 'slope-2',
    title: 'SLOPE RUN 2',
    url: 'https://unblocked-games.s3.amazonaws.com/slope.html',
    description: 'Level up your reflexes in this fast-paced sequel.',
    thumbnailText: 'SLOPE 2'
  },
  {
    id: 'tunnel-rush',
    title: 'TUNNEL RUSH',
    url: 'https://unblocked-games.s3.amazonaws.com/slope.html',
    description: 'High speed tunnel navigation challenge.',
    thumbnailText: 'TUNNEL'
  }
];

// Components
const AdBanner = () => (
  <div className="w-full bg-gray-800 border-y border-gray-700 text-gray-400 py-8 flex items-center justify-center font-mono text-sm tracking-widest uppercase">
    [ ADVERTISEMENT SPACE - SCHOOL SAFE MODE ]
  </div>
);

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  return (
    <header className="bg-gray-900 border-b border-green-500/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-green-500 font-black text-2xl tracking-tighter text-glow">
            SLOPE 2025
          </span>
          <span className="hidden sm:inline text-xs text-gray-500 font-mono">
            V3.0.1_STABLE
          </span>
        </Link>

        <nav className="flex items-center space-x-4">
          <div className="relative hidden md:block">
            <input 
              type="text"
              placeholder="SEARCH GAMES..."
              className="bg-gray-800 border border-gray-700 text-green-400 px-4 py-1 text-xs focus:outline-none focus:border-green-500 w-48"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="absolute right-2 top-1 text-gray-500 hover:text-green-500 text-[10px]">
              GO
            </button>
          </div>
          <Link to="/" className="text-xs text-gray-300 hover:text-green-500 font-bold px-2 py-1 border border-transparent hover:border-green-500/50 transition-all">
            [ HOME ]
          </Link>
          <button className="text-xs text-gray-300 hover:text-green-500 font-bold px-2 py-1 border border-transparent hover:border-green-500/50 transition-all">
            [ SETTINGS ]
          </button>
        </nav>
      </div>
    </header>
  );
};

const GameCard = ({ game }: { game: Game }) => (
  <Link 
    to={`/game/${game.id}`}
    className="group relative bg-gray-800 border border-gray-700 hover:border-green-500 transition-all overflow-hidden flex flex-col h-full"
  >
    <div className="aspect-video bg-black flex items-center justify-center relative overflow-hidden">
      <div className="text-green-500 font-black text-4xl group-hover:scale-110 transition-transform duration-500 opacity-20 select-none">
        {game.thumbnailText}
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-green-500/0 group-hover:bg-green-500/10 transition-colors">
        <span className="text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity border-2 border-white px-4 py-2 uppercase tracking-widest text-sm">
          PLAY NOW
        </span>
      </div>
    </div>
    <div className="p-4 flex-grow">
      <h3 className="text-green-500 font-bold text-lg mb-1">{game.title}</h3>
      <p className="text-gray-400 text-xs leading-relaxed">{game.description}</p>
    </div>
    <div className="px-4 py-2 bg-gray-900/50 border-t border-gray-700 flex justify-between items-center">
      <span className="text-[10px] text-gray-500 font-mono uppercase">Unblocked 2025</span>
      <span className="text-[10px] text-green-600 font-mono">ONLINE</span>
    </div>
  </Link>
);

const Home = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div className="mb-12 text-center">
      <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter">
        SLOPE UNBLOCKED <span className="text-green-500">2025</span>
      </h1>
      <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
        Experience the fastest unblocked game site optimized for school and office environments. No lag, no downloads, just speed.
      </p>
    </div>

    <AdBanner />

    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {GAMES.map(game => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>

    <div className="mt-16 bg-gray-900/50 p-8 border border-gray-800 rounded-sm">
      <h2 className="text-xl font-bold text-green-500 mb-4 uppercase tracking-wider">How to Play Slope</h2>
      <div className="grid md:grid-cols-2 gap-8 text-sm text-gray-400 leading-relaxed">
        <p>
          Slope is the ultimate physics-based runner where you control a ball down a steep slope. The further you go, the faster your ball travels! Use the A/D or Arrow Keys to steer. Avoid the red blocks at all costs.
        </p>
        <p>
          This unblocked version is specifically tuned for 2025 school networks, ensuring zero latency and high compatibility with Chrome, Safari, and Firefox.
        </p>
      </div>
    </div>
  </div>
);

const GamePlayer = () => {
  const { id } = useParams();
  const game = GAMES.find(g => g.id === id) || GAMES[0];
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <div className="bg-gray-900 border-b border-gray-800 p-2 flex items-center justify-between">
        <button 
          onClick={() => navigate('/')}
          className="text-xs font-bold text-gray-400 hover:text-white px-4 py-1 flex items-center gap-2"
        >
          [ BACK TO HOME ]
        </button>
        <h2 className="text-sm font-bold text-green-500 uppercase tracking-widest">
          NOW PLAYING: {game.title}
        </h2>
        <div className="flex gap-4">
          <button className="text-xs text-gray-500 hover:text-white">[ RESTART ]</button>
          <button className="text-xs text-gray-500 hover:text-white">[ FULLSCREEN ]</button>
        </div>
      </div>
      
      <div className="bg-black relative">
        <iframe 
          src={game.url}
          title={game.title}
          className="w-full h-[70vh] md:h-[80vh] border-none"
          allowFullScreen
          loading="lazy"
        />
      </div>

      <div className="bg-gray-900 p-4 border-y border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-xs">
            <span className="font-bold text-green-500 mr-2">CONTROLS:</span>
            A / LEFT: STEER LEFT | D / RIGHT: STEER RIGHT
          </div>
          <div className="flex gap-6">
             <span className="text-[10px] text-gray-600 uppercase">Server: Optimized 2025</span>
             <span className="text-[10px] text-green-600">STABILITY: 100%</span>
          </div>
        </div>
      </div>

      {/* New Content Section for SEO and User Guide */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="strategy mt-8 text-gray-300 p-4 bg-gray-800 rounded-lg">
          Minimalist art, maximum challenge. Slope Unblocked 2025 tests your pure reaction speed. Control a ball rolling down a neon-style 3D city at breakneck speeds, avoiding red obstacles and the abyss. As time passes, the ball gets faster, and the track becomes more twisted and unpredictable. It is the classic definition of an "easy to learn, hard to master" game.
          <br /><br />
          Survival Rule: Don't look at the ball; look ahead of it. By focusing on the horizon, you can anticipate upcoming obstacles. Staying in the middle is generally safe, but be ready to ride the walls to avoid moving barriers. Powered by the Y8 engine, the 3D effects run silky smooth in 2025 browsers. Challenge your friends to see who can survive the longest run!
        </div>

        <div className="other-games mt-8 bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-700">
          <h3 className="text-xl font-bold text-white mb-4 border-b border-gray-600 pb-2">More Unblocked Games 2025</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 list-none">
              <li className="mb-2"><a href="https://snakegame.cfd" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Snake Game Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://playzero2025.sbs" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Zero Lag Games Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://freegames2025.sbs" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Free Games Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://nodownload2025.online" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play No Download Games Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://unblocked2025.cfd" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Unblocked Games 2025 (Main)</a></li>
              <li className="mb-2"><a href="https://unblocked2025.sbs" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Best Unblocked Games 2025</a></li>
              <li className="mb-2"><a href="https://promax.it.com" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play ProMax Games Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://retrobowl2025.online" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Retro Bowl Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://1v1lol2025.online" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play 1v1.LOL Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://drift2025.site" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Drift Hunters Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://slope2025.online" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Slope Game Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://gd2025.site" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Geometry Dash Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://motox3m2025.online" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Moto X3M Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://surfers2025.site" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Subway Surfers Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://run32025.online" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Run 3 Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://fireboy2025.site" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Fireboy & Watergirl Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://paperio2025.online" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Paper.io Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://driftbest2025.site" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Drift Hunters MAX Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://gd-full2025.site" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Geometry Dash Full Unblocked 2025</a></li>
              <li className="mb-2"><a href="https://subway2025.online" className="text-blue-400 hover:text-blue-300 transition-colors duration-200">Play Subway Surfers World Unblocked 2025</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-gray-900 border-t border-gray-800 py-12 mt-auto">
    <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
      <div className="flex gap-8 mb-8">
        <Link to="/" className="text-xs text-gray-500 hover:text-green-500 uppercase">Privacy Policy</Link>
        <Link to="/" className="text-xs text-gray-500 hover:text-green-500 uppercase">Terms of Service</Link>
        <Link to="/" className="text-xs text-gray-500 hover:text-green-500 uppercase">Contact</Link>
        <Link to="/" className="text-xs text-gray-500 hover:text-green-500 uppercase">DMCA</Link>
      </div>
      <p className="text-[10px] text-gray-700 uppercase tracking-widest text-center">
        © 2025 SLOPE UNBLOCKED SCHOOL EDITION. ALL RIGHTS RESERVED. <br/>
        OPTIMIZED FOR CHROMEBOOKS AND SCHOOL NETWORKS.
      </p>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-white">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/game/:id" element={<GamePlayer />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
