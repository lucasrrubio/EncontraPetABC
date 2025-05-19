import React from 'react'

type props = React.ComponentProps<"option">;

const Option = ({children, ...props}:props) => {
  return (
    <option {...props}>
      {children}
    </option>
  );
};

export default Option;