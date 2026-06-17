import Header from "./componentes/Header";
import FormSub from "./componentes/FormSub";
import InfoDis from "./componentes/InfoDis";

function App() {
  return (
    <>
      <div className="min-h-screen bg-[#ff7978] bg-cover flex flex-col lg:flex-row items-center justify-center gap-12 p-6 lg:px-24 text-white font-sans">
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <Header />
        </div>
        <div className="w-full lg:w-1/2 max-w-135 flex flex-col">
          <InfoDis />
          <FormSub />
        </div>
      </div>
    </>
  );
}

export default App;
