import { Variants } from "../../utils/enums"

type props = React.ComponentProps<"button"> & {
  variant?: Variants;
  className?: string;  // aceita classes extras
}

const Button = ({variant = Variants.PRIMARY, children, className = "", ...props}: props) => {
  return (
    <button className={`${variant} ${className}`} {...props}>
      {children}
    </button>
  )
}

export default Button
