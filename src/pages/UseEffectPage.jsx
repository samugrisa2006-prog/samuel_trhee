import { useEffect, useState } from "react";

export default function UseEffectPage() {
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    setMensaje("Componente cargado correctamente 🚀");
  }, []);

  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-2 text-gray-800">useEffect</h1>
      <p className="text-gray-500 mb-6">
        Ejecuta código cuando el componente se monta.
      </p>

      <div className="bg-gray-100 p-6 rounded-lg shadow-inner">
        <p className="text-lg text-green-600 font-semibold">{mensaje}</p>
      </div>
    </div>
  );
}