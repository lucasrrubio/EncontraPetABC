import { Link } from 'react-router-dom'
import { Variants } from '../../utils/enums'
import LinkWrapper from '../link/link-wrapper'
import logo from './logo.svg'

const Header = () => {
  return (
    <header className='flex flex-nowrap flex-row justify-between px-30 py-7 w-full content-center'>
      <Link to="/"><img src={logo} alt="Logo" /></Link>
      <nav>
        <ul className='flex flex-nowrap flex-row'>
          <li>
            <LinkWrapper to="" variant={Variants.GHOST}>
              Perdidos
            </LinkWrapper>
          </li>
          <li>
            <LinkWrapper to="" variant={Variants.GHOST}>
              Encontrados
            </LinkWrapper>
          </li>
        </ul>
      </nav>
      <LinkWrapper to="" variant={Variants.SECONDARY}>
        Registros
      </LinkWrapper>
    </header>
  )
}

export default Header