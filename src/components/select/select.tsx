import React from 'react'

type props = React.ComponentProps<"select">&{
  label: string,
  error?: string,
};

const Select = ({label, error, name, onChange, children, ...props}: props) => {
  return (
    <div className='flex flex-nowrap flex-col gap-2 w-full *:text-sm *:font-medium *:leading-5'>
      <label className='text-gray-900' htmlFor={name}>{label}</label>
      <select
        name={name}
        id={name}
        onChange={onChange}
        className='px-7 py-4 bg-transparent text-gray-900 rounded-lg border border-gray-400 shadow-sm'
        {...props}
      >
        {children}
      </select>
      {error && <div className='text-red-500'>{error}</div>}
    </div>
  );
};

export default Select;