import React from 'react'

type props = React.ComponentProps<"nav">;

const Pagination = ({children, ...props}: props) => {
  return (
    <nav className='flex flex-nowrap flex-row gap-2 px-3 py-1 w-fit rounded-full border border-gray-400 shadow-sm' {...props}>
      <ul>
        {children}
      </ul>
    </nav>
  );
};

export default Pagination;