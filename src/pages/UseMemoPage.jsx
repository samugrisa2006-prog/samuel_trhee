import { useState, useMemo } from "react";

export default function UseMemoPage() {
  const [num, setNum] = useState(1);

  const doble = useMemo(() => {
    console.log("Calculando...");
    return num * 2;
  }, [num]);

  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-2 text-gray-800">useMemo</h1>
      <p className="text-gray-500 mb-6">
        Memoriza valores para evitar cálculos innecesarios.
      </p>

      <div className="bg-gray-100 p-6 rounded-lg shadow-inner">
        <p className="text-xl mb-2">Número: {num}</p>
        <p className="text-lg mb-4">Doble: {doble}</p>

        <button
          onClick={() => setNum(num + 1)}
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Aumentar
        </button>
      </div>
    </div>
  );
}