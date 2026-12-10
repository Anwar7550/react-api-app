import Axios from "./Components/Axios"
import First from "./Components/First"
import Second from "./Components/Second"



function App() {
  

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-3 py-6 sm:px-6 lg:px-8">
      <First />
      <Second />
      <Axios />
    </main>
  )
}

export default App
