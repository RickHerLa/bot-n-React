import { Button } from "./components/Button";

function App() {
  return (
    <div>
      <Button>Botón primario</Button>
      <Button variant="outline">Botón outline</Button>
      <Button variant="destructive">Botón destructivo</Button>

      <div>
        <Button
          rounded
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 text-lg font-semibold rounded-full"
        >
          Este es un botón redondeado
        </Button>
      </div>
    </div>
  );
}

export default App;
