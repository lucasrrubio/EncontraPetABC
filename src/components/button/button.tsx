import { Variants } from "../../utils/enums"

type props = React.ComponentProps<"button"> & {
  variant?: Variants;
}

const Button = ({variant = Variants.PRIMARY, children, ...props}: props) => {
  return (
    <button className={variant} {...props}>
      {children}
    </button>
  )
}

export default Button