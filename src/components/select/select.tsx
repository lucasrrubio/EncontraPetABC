import React from 'react'

type props = React.ComponentProps<"select">&{
  label: string,
};

const Select = ({label, name, onChange,children, ...props}: props) => {
  return (
    <div className='flex flex-nowrap flex-col gap-2 w-full *:text-sm *:font-medium *:leading-5 *:text-gray-900'>
      <label htmlFor={name}>{label}</label>
      <select
        name={name}
        id={name}
        onChange={onChange}
        className='px-7 py-4 bg-transparent rounded-lg border border-gray-400 shadow-sm'
        {...props}
      >
        {children}
      </select>
    </div>
  );
};

export default Select;