import { useState } from "react";

export default function UseStatePage() {
  const [contador, setContador] = useState(0);

  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold mb-2">useState</h1>
      <p className="text-gray-600 mb-4">
        Permite manejar estado en componentes.
      </p>

      <p className="text-xl mb-4">Contador: {contador}</p>

      <button
        onClick={() => setContador(contador + 1)}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition"
      >
        Incrementar
      </button>
    </div>
  );
}