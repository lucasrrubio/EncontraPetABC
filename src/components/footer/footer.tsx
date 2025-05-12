import { PropsWithChildren } from "react";

type props = {
  children?: React.FC,
}

const Footer = ({children}: PropsWithChildren<props>) => {
  return (
    <footer className='flex flex-nowrap flex-row py-10 px-30 w-screen bg-slate-200 *:w-full *:text-zinc-500 *:font-medium'>
      {children}
      <p className=''>
        © 2025 EncontraPetABC. Todos os direitos reservados.
      </p>
    </footer>
  )
}

export default Footer;