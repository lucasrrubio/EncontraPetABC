import { ChevronRight } from "lucide-react"
import LinkWrapper from "../../components/link/link-wrapper"

type props = React.ComponentProps<"section"> & {
  text: string, status: string,
}

const Recents = ({text, children, ...props}: props) => {
  return (
    <section className="flex flex-nowrap flex-col gap-6 px-30 py-10" {...props}>
      <div className="flex flex-wrap flex-row justify-between items-center">
        <h2 className="text-2xl font-bold leading-9 text-sky-950">
          {text}
        </h2>
        <LinkWrapper to="">
          Ver mais
          <ChevronRight size={24}/>
        </LinkWrapper>
      </div>
      <div className="flex flex-wrap flex-row gap-6">
        {children}
      </div>
    </section>
  )
}

export default Recents