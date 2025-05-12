import { PropsWithChildren } from "react"
import { Variants } from "../../utils/enums"

type props = {
  variant?: Variants,
  children?: any,
  text: string,
}

const Button = ({variant = Variants.PRIMARY, children, text}: PropsWithChildren<props>) => {
  return (
    <button className={`flex flex-nowrap flex-row gap-2 items-center px-6 py-3 w-fit rounded-full font-medium ${variant}`}>
      {children}
      {text}
    </button>
  )
}

export default Button