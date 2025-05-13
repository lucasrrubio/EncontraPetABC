import { Link } from "react-router-dom";
import { Variants } from "../../utils/enums";

type props = React.ComponentProps<typeof Link> & {
  variant?: Variants;
}

const LinkWrapper = ({children, variant = Variants.PRIMARY, ...props}: props) => {
  return (
    <Link className={variant} {...props}>
      {children}
    </Link>
  );
};

export default LinkWrapper;