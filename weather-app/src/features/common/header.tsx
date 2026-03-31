import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl">🌤️</span>
            <div>
              <h1 className="text-3xl font-bold text-white">
                Laikapstākļu Aplikācija
              </h1>
              <p className="text-blue-100 text-sm mt-1">
                Reāllaikā laikapstākļi jebkurā pasaules vietā
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-sm">
              Dati no OpenWeatherMap
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};