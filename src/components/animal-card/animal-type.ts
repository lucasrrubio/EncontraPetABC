import { Sex, Species } from "../../utils/enums";

type Animal = {
  name: string;
  sex: Sex;
  species: Species;
  local: string;
  date: string;
  image?: string;
};

export default Animal;
