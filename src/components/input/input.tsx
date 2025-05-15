import React from 'react'

type props = React.ComponentProps<"input"> & {
    label: string,
};

const Input = ({label, name, type = 'text', ...props}: props) => {
  return (
    <div className='flex flex-nowrap flex-col gap-2 w-full *:text-sm *:font-medium *:leading-5 *:text-gray-900'>
        <label htmlFor={name}>{label}</label>
        <input id={name} type={type} {...props} className='px-7 py-4 bg-transparent rounded-lg border border-gray-400 shadow-sm' />
    </div>
  )
}

export default Input