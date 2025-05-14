import React from 'react'

type props = React.ComponentProps<"input"> & {
    label: string,
}

const Input = ({label, name, type, ...props}: props) => {
  return (
    <div className='flex flex-nowrap flex-col w-full *:text-sm *:font-medium *:leading-5'>
        <label htmlFor={name} className=''>{label}</label>
        <input id={name} type={type} {...props} className='px-7 py-4 text-gray-400 bg-transparent rounded-lg outline outline-gray-400' />
    </div>
  )
}

export default Input