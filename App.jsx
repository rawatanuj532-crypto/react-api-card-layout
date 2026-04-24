import { useState ,useEffect } from 'react'
import './assets/api-card.css'

function App() {
  const [cards, setCards] = useState([])

  const fetchData = async ()=>{
    let a = await fetch("https://jsonplaceholder.typicode.com/posts")
    let data = await a.json()
    setCards(data);
  }
  useEffect(() => {
    fetchData()
  }, [])
  
  return (
   <>
   <div className="container">
{cards.map((card)=>{
  return <div key={card.id} className='card'>
    <img src="https://tse2.mm.bing.net/th/id/OIP.UrK19LjrfBxmi1UTrbis8QHaDo?pid=Api&P=0&h=180" alt="" />
   <h3>{card.title}</h3>
   <p>{card.body}</p>
   <p>By UserID:{card.userId}</p>
  </div>
})}
   </div>
   </>
  )
}

export default App
