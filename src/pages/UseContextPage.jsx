export default function UseContextPage() {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-2 text-gray-800">useContext</h1>
      <p className="text-gray-500 mb-6">
        Comparte datos entre componentes sin props.
      </p>

      <div className="bg-gray-100 p-6 rounded-lg shadow-inner">
        <p className="text-gray-700">
          Aquí podrías implementar un contexto global (tema, usuario, etc.)
        </p>
      </div>
    </div>
  );
}