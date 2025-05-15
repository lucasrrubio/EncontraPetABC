import React from 'react'
import { NavLink  } from "react-router-dom";

type props = React.ComponentProps<typeof NavLink >;

const PaginationItem = ({to, children, ...props}: props) => {
  return (
    <li className='list-none'>
      <NavLink  to={to} className={({ isActive }) => 
        isActive ? 'flex flex-nowrap justify-center items-center size-8 text-sm font-bold text-sky-950 bg-sky-200 rounded-sm' : 'flex flex-nowrap justify-center items-center size-8 text-sm font-medium text-zinc-500 rounded-sm'
      } {...props}>
        {children}
      </NavLink >
    </li>
  );
};

export default PaginationItem;