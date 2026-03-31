import React from 'react';
import { Header } from './features/common/header';
import { WeatherContainer } from './features/weather/weathercontainer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />

      <main className="py-8">
        <WeatherContainer />
      </main>

      <footer className="bg-gray-800 text-gray-300 text-center py-6 mt-12">
        <p>© 2026 Laikapstākļu Aplikācija. Visi tiesības paturētas.</p>
      </footer>
    </div>
  );
}

export default App;