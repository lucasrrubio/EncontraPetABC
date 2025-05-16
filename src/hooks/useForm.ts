import React from 'react'

const useForm = () => {
  const [value, setValue] = React.useState('');
  const [error, setError] = React.useState('')
  
  function validate() {
    if (value.length === 0) {
      setError('Preencha um valor.');
      return false;
    } else {
      setError('')
      return true;
    }
  }

  function onChange({ target }: React.ChangeEvent<HTMLInputElement>) {
    if(error) validate();
    setValue(target.value);
  }

  return {
    value,
    setValue,
    onChange,
    error,
    validate: () => validate(),
    onBlur: () => validate(),
  }
}

export default useForm