import { useEffect, useState } from 'react'
import axios from "axios"


function App() {

  const apiUrl = "https://lanciweb.github.io/demo/api/actresses/"
  const [data, setData] = useState([])
  function getData() {
    axios.get(apiUrl).then((result) => {
      let risultati = result.data
      console.log(risultati)
      setData[risultati]
      console.log({ data })
    })
  }
  useEffect(getData, [])
  return (
    <div>
      <header>
        <h1>ACTRESSES</h1>
      </header>
      <main>
        { }
      </main>
      <footer></footer>
    </div>
  )
}

export default App
