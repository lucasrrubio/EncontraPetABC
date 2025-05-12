import { Clock, Dot, MapPin } from 'lucide-react';
import Animal from './animal-type';
import Louro from './Louro.png'
import { useState } from 'react';

const AnimalCard = ({name, sex, species, local, date}: Animal) => {
  const [Name, setName] = useState();
  const [Sex, setSex] = useState();
  const [Species, setSpecies] = useState();
  const [Local, setLocal] = useState();
  const [Date, setDate] = useState();

  return (
    <div className='flex flex-nowrap flex-col gap-4 p-4 w-1/5 max-w-3xs rounded-lg bg-gray-100 shadow-lg '>
      <img src={Louro} alt={`foto de ${name}`} className='rounded-lg' />
      <div className='flex flex-nowrap flex-col gap-1 size-full'>
        <h1 className='text-gray-900 font-bold leading-6'>{name}</h1>
        <div className='flex flex-nowrap flex-row items-center *:text-gray-500 *:text-xs *:font-medium'>
          <p>{species}</p>
          <Dot />
          <p>{sex}</p>
        </div>
        <div className='flex flex-wrap flex-row justify-between *:flex *:flex-nowrap *:flex-row *:gap-1 *:items-center *:text-gray-900'>
          <div>
            <MapPin size={16} color='#667479'/>
            <p>{local}</p>
          </div>
          <div>
            <Clock size={16} color='#667479'/>
            <p>{date}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnimalCard;