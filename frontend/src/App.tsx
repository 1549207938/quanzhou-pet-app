import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import MagicStation from './pages/MagicStation';
import PetGame from './pages/PetGame';
import PetVision from './pages/PetVision';
import Profile from './pages/Profile';

function App() {
  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<MagicStation />} />
          <Route path="game" element={<PetGame />} />
          <Route path="vision" element={<PetVision />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
