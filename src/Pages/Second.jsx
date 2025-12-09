import React, { useEffect, useState } from "react";
import axios from 'axios';

function Second() {

  const [apivalue, setApivalue] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const perPage = 5;
  const start = (currentPage - 1) * perPage;
  const end = start + perPage;
  const currentFood = apivalue.slice(start, end);

  async function display() {
    const res = await axios.get('https://www.themealdb.com/api/json/v1/1/categories.php');
    setApivalue(res.data.categories);
  }

  useEffect(() => {
    display();
  }, []);

  return (
    <div>
      <h1>Pagination fo Food</h1>

      {
        currentFood.map((item) => (
        <h3>{item.strCategory}</h3>

      ))}

      <button  onClick={() => setCurrentPage(p => p - 1)}> PREVIOUS </button>
      <button  onClick={() => setCurrentPage(p => p + 1)} >  NEXT </button>
    </div>
  )
}

export default Second
