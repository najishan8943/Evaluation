import React, { useEffect, useState } from "react";
import axios from 'axios'

function App() {
  const items = Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 5;  
  const Start = (currentPage - 1) * perPage;
  const End = Start + perPage;
  const currentItems = items.slice(Start, End);
  console.log(currentItems);

  return (
    <div>
      <h1>Pagination in React</h1>
       <h3>current page:{currentPage}</h3>
        <button onClick={()=>setCurrentPage(p => p - 1)}> PREVIOUS</button>
      {
        currentItems.map((items)=>(
          <h4>{items}</h4>
        ))
      }
        <button onClick={() =>setCurrentPage(p => p + 1)}>NEXT</button>
 </div>

    
  );
}

export default App;
