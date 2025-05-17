import React from 'react'

type props = React.ComponentProps<"option">;

const Option = ({value, children, ...props}:props) => {
  return (
    <option value={value} {...props}>
      {children}
    </option>
  );
};

export default Option;