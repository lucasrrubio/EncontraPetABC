import React from 'react'
import Animal from './animal-type';

const AnimalCard = ({name, sex, species, local, date}: Animal) => {
  return (
    <div className='card'>
      <img src="" alt={`foto de ${name}`} />
      <div>
        <h1>{name}</h1>
        <p>{species} - {sex}</p>
        <div>
          <p>{local}</p>
          <p>{date}</p>
        </div>
      </div>
    </div>
  );
}

export default AnimalCard;