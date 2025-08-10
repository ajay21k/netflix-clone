import React, { useEffect, useRef, useState } from "react";
import "./TitleCard.css";
import cards_data from "../../assets/cards/Cards_data";
import {Link} from 'react-router-dom'
const TitleCard = ({title,category}) => {

  const [apiData,setApiData] = useState([]);
  const cardsRef = useRef(null);
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4MGY5YjJjZmVjM2NiOWQwY2NhODY2Njk5ODRlYmYwZSIsIm5iZiI6MTc1NDgzNDMzMS41Nzc5OTk4LCJzdWIiOiI2ODk4YTU5YmU5OWE3MDQ4YTk1ZTMzYmEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.2bcYCQP8gMramEnwbgjGNMksuRRnZuPJlqNHuetDH_w'
  }
};



  useEffect(() => {

    fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results))
    .catch(err => console.error(err));

    const el = cardsRef.current;
    if (!el) return;

    const handleWheel = (event) => {
      if (event.deltaY === 0) return;
      event.preventDefault();
      el.scrollLeft += event.deltaY;
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <div className="Title-card">
      <h2>{title?title:"Popular in Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => {
          return <Link to={`/player/${card.id}`}className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>
    </div>
  );
};

export default TitleCard;
