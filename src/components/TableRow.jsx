import React from 'react'

const TableRow = ({row}) => {

  return (
    <tr>
            <td>{row.id}</td>
            <td>{row.symbol}</td>
            <td>{row.name}</td>
            <td><img src={row.image} alt="" /></td>
            <td>{row.current_price}</td>  
    </tr>
  )
}

export default TableRow