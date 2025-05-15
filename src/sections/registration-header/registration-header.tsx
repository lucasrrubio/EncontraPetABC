import { ChevronLeft } from 'lucide-react'
import LinkWrapper from '../../components/link/link-wrapper'
import { Variants } from '../../utils/enums'

type props = React.ComponentProps<typeof LinkWrapper>

const RegistrationHeader = ({to}:props) => {
  return (
    <div className='grid grid-cols-3 gap-auto items-center w-full border-b shadow-sm'>
        <LinkWrapper variant={Variants.GHOST} to={to}>
          <ChevronLeft size={24}/>
          Voltar
        </LinkWrapper>
        <h2 className='justify-self-center w-fit text-medium font-bold text-sky-950'>
          <span>Criar anúncio</span>
        </h2>
        <div />
    </div>
  )
}

export default RegistrationHeader