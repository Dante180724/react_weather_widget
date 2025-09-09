import "./App.css";
import WeatherWidget from "./components/weatherWidget/weatherWidget";

function App() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-2 sm:p-3 md:p-4">
      <WeatherWidget />
    </div>
  );
}

export default App;
