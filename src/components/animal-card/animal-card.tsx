import { Clock, Dot, MapPin } from 'lucide-react';
import Animal from './animal-type';
import Louro from './Louro.png';
import React from 'react';

type props = React.ComponentProps<'div'>&Animal

const AnimalCard = ({ name, sex, species, local, date, image, ...props }: props) => {
  const [foto, setFoto] = React.useState(Louro);

  React.useEffect(() => {
    setFoto(image || Louro);
  }, [foto, image])

  return (
    <div
      className='flex flex-col gap-4 p-4 max-w-3xs rounded-lg bg-slate-200 shadow-lg cursor-pointer hover:shadow-xl transition'
      {...props}
    >
      <img src={foto} alt={`foto de ${name}`} className='rounded-lg' />
      <div className='flex flex-col gap-1'>
        <h1 className='text-gray-900 font-bold leading-6'>{name}</h1>
        <div className='flex flex-row items-center text-gray-500 text-xs font-medium'>
          <p>{species}</p>
          <Dot className='stroke-gray-500' />
          <p>{sex}</p>
        </div>
        <div className='flex flex-col justify-between text-gray-900'>
          <div className='flex items-center gap-1'>
            <MapPin size={16} className='stroke-gray-500' />
            <p>{local}</p>
          </div>
          <div className='flex items-center gap-1'>
            <Clock size={16} className='stroke-gray-500' />
            <p>{date}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimalCard;