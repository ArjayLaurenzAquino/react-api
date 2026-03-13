import { useEffect, useState } from 'react'
import axios from "axios"


function App() {

  const apiUrl = "https://lanciweb.github.io/demo/api/actresses/"
  const [data, setData] = useState([])
  function getData() {
    axios.get(apiUrl).then((result) => {
      const risultati = result.data
      console.log(risultati)

      setData(risultati)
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

        <div className="flexbox flexwrap gap1">

          {data.map(info => {
            return <div className="card flexbox">
              <p>{info.name}</p>
              <img className='flexbox' src={info.image} alt={info.name} />
              <p>Year of Birth {info.birth_year}</p>
              <p>{info.nationality}</p>
              <p>{info.biography}</p>
              <p>{info.awards}</p>
            </div>
          })}


        </div>
      </main>
      <footer></footer>
    </div>
  )
}

export default App
