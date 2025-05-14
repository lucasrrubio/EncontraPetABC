type props = React.ComponentProps<'footer'>;

const Footer = ({children, ...props}: props) => {
  return (
    <footer className='flex flex-nowrap flex-row py-10 px-30 w-screen bg-slate-200 rounded-t-4xl *:w-full *:text-zinc-500 *:font-medium' {...props}>
      {children}
      <p>
        © 2025 EncontraPetABC. Todos os direitos reservados.
      </p>
    </footer>
  )
}

export default Footer;