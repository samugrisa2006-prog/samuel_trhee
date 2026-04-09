import { useState, useCallback } from "react";

export default function UseCallbackPage() {
  const [count, setCount] = useState(0);

  const incrementar = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-2 text-gray-800">useCallback</h1>
      <p className="text-gray-500 mb-6">
        Memoriza funciones para mejorar rendimiento.
      </p>

      <div className="bg-gray-100 p-6 rounded-lg shadow-inner">
        <p className="text-xl mb-4">Contador: {count}</p>

        <button
          onClick={incrementar}
          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded transition"
        >
          Incrementar
        </button>
      </div>
    </div>
  );
}