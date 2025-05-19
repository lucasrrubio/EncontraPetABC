type props = React.ComponentProps<"input"> & {
    label?: string,
    error?: string,
};

const Input = ({label, error, name, type = 'text', value, onChange, ...props}: props) => {
  return (
    <div className='flex flex-nowrap flex-col gap-2 w-full *:text-sm *:font-medium *:leading-5'>
        <label className="text-gray-900" htmlFor={name}>{label}</label>
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className='px-7 py-4 bg-transparent text-gray-900 rounded-lg border border-gray-400 shadow-sm'
          {...props}
        />
        {error && <div className='text-red-500'>{error}</div>}
    </div>
  )
}

export default Input