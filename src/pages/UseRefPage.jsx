import { useRef } from "react";

export default function UseRefPage() {
  const inputRef = useRef();

  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-2 text-gray-800">useRef</h1>
      <p className="text-gray-500 mb-6">
        Permite acceder a elementos del DOM.
      </p>

      <div className="bg-gray-100 p-6 rounded-lg shadow-inner">
        <input
          ref={inputRef}
          className="border p-2 rounded w-60"
          placeholder="Escribe algo..."
        />

        <br />

        <button
          onClick={() => inputRef.current.focus()}
          className="mt-4 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition"
        >
          Enfocar input
        </button>
      </div>
    </div>
  );
}