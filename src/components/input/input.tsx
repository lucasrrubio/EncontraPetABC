import React from 'react'

type props = React.ComponentProps<"input"> & {
    label: string,
}

const Input = ({label, name, type = 'text', ...props}: props) => {
  return (
    <div className='flex flex-nowrap flex-col gap-1 w-full *:text-sm *:font-medium *:leading-5 *:text-gray-900'>
        <label htmlFor={name}>{label}</label>
        <input id={name} type={type} {...props} className='px-7 py-4 bg-transparent rounded-lg outline outline-gray-400' />
    </div>
  )
}

export default Input