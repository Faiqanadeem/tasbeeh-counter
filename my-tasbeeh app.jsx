import { useState } from "react";

function App() {
  // Step 1: state create ki
  const [count, setCount] = useState(0);

  // Step 2: functions banaye
  const increaseCount = () => {
    setCount(count + 1);
  };

  const resetCount = () => {
    setCount(0);
  };

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gray-100">
      
      {/* Number */}
      <h1 className="text-9xl font-bold mb-10">
        {count}
      </h1>

      {/* Buttons */}
      <div className="flex gap-5">
        <button
          onClick={increaseCount}
          className="bg-green-500 text-white px-6 py-3 rounded-lg text-xl"
        >
          Count
        </button>

        <button
          onClick={resetCount}
          className="bg-red-500 text-white px-6 py-3 rounded-lg text-xl"
        >
          Reset
        </button>
      </div>

    </div>
  );
}

export default App;