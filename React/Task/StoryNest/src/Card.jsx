import { useEffect, useState } from "react";
import Book from "./Components/Book";

function Card() {

  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/Data.json")
      .then((res) => res.json())
      .then((result) => {
        console.log("Full Data:", result);
        console.log("Products:", result.products);

        setData(result);
      })
      .catch((error) => console.log(error));
  }, []);

  console.log("State Data:", data);

  return (
    <div className="container">

      {data.map((item) => (
        <Book key={item.id} item={item} />
      ))}

    </div>
  );
}

export default Card;