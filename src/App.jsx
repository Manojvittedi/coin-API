import React, { useEffect, useState } from 'react'
import TableRow from './components/TableRow'
import './App.css'

const App = () => {
  const [data,setData] = useState([])
  useEffect(()=>{
    fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false")
    .then(response => response.json())
    .then(response => setData(response))
    .catch(error => console.log(error))
  },[])
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>id</th>
            <th>symbol</th>
            <th>name</th>
            <th>image</th>
            <th>current_price</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item,index)=>{
          return <TableRow key={item.id} row={item}/>
        })}
        </tbody>
      </table>
        
    </div>
  )
}

export default App