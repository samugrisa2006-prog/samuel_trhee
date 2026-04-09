import { useReducer } from "react";

function reducer(state, action) {
  switch (action) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    default:
      return state;
  }
}

export default function UseReducerPage() {
  const [state, dispatch] = useReducer(reducer, 0);

  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-2 text-gray-800">useReducer</h1>
      <p className="text-gray-500 mb-6">
        Maneja estados complejos con lógica.
      </p>

      <div className="bg-gray-100 p-6 rounded-lg shadow-inner">
        <p className="text-2xl font-bold mb-4">{state}</p>

        <div className="flex justify-center gap-3">
          <button
            onClick={() => dispatch("increment")}
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded"
          >
            +
          </button>

          <button
            onClick={() => dispatch("decrement")}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
          >
            -
          </button>
        </div>
      </div>
    </div>
  );
}