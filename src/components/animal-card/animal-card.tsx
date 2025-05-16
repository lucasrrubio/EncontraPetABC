import { Clock, Dot, MapPin } from 'lucide-react';
import Animal from './animal-type';
import Louro from './Louro.png';

type props = React.ComponentProps<'div'>&Animal

const AnimalCard = ({ name, sex, species, local, date, image, ...props }: props) => {
  return (
    <div className='flex flex-nowrap flex-col gap-4 p-4 w-1/5 max-w-3xs rounded-lg bg-slate-200 shadow-lg' {...props}>
      <img src={image || Louro} alt={`foto de ${name}`} className='rounded-lg' />
      <div className='flex flex-nowrap flex-col gap-1 size-full'>
        <h1 className='text-gray-900 font-bold leading-6'>{name}</h1>
        <div className='flex flex-nowrap flex-row items-center *:text-gray-500 *:text-xs *:font-medium'>
          <p>{species}</p>
          <Dot className='stroke-gray-500' />
          <p>{sex}</p>
        </div>
        <div className='flex flex-wrap flex-row justify-between *:flex *:flex-nowrap *:flex-row *:gap-1 *:items-center *:text-gray-900'>
          <div>
            <MapPin size={16} className='stroke-gray-500' />
            <p>{local}</p>
          </div>
          <div>
            <Clock size={16} className='stroke-gray-500' />
            <p>{date}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimalCard;