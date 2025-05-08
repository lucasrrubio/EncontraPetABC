import { Sex, Species } from "../../utils/enums";

type Animal = {
  name: string,
  sex: Sex,
  species: Species,
  local: string,
  date: string,
}

export default Animal;