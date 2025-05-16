import { Sex, Species } from "../../utils/enums";

type Animal = {
  name: string;
  sex: string;
  species: string;
  local: string;
  date: string;
  image?: string;
};

export default Animal;
