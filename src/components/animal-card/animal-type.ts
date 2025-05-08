enum Sex {
  MACHO = "Macho",
  FEMEA = "Fêmea",
}

enum Species {
  CACHORRO = "Cachorro",
  GATO = "Gato",
  PASSARO = "Pássaro",
}

type Animal = {
  name: string,
  sex: Sex,
  species: Species,
  local: string,
  date: any,
}

export default Animal;