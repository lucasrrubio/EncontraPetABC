import { ChevronRight } from "lucide-react"
import LinkWrapper from "../../components/link/link-wrapper"
import useFetch from "../../hooks/useFetch";
import React from "react";
import AnimalCard from "../../components/animal-card/animal-card";
import { jsonData } from "../../utils/types";

type props = React.ComponentProps<"section"> & {
  text: string,
  url: string,
  link: string,  // link para onde o botão "Ver mais" deve levar
}

const Recents = ({text, url, link, ...props}: props) => {
  const {data, request } = useFetch();

  const options: object = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
  }

  React.useEffect(() => {
      async function fetchData() {
        const {response, json} = await request(url, options);
        console.log(response);
        console.log(json);
      };
      fetchData();
    }, [request, url])  // adicionei url para atualizar se mudar a url
  
  return (
    <section className="flex flex-nowrap flex-col gap-6 px-30 py-10" {...props}>
      <div className="flex flex-wrap flex-row justify-between items-center">
        <h2 className="text-2xl font-bold leading-9 text-sky-950">
          {text}
        </h2>
        <LinkWrapper to={link}>
          Ver mais
          <ChevronRight size={24}/>
        </LinkWrapper>
      </div>
      <div className="flex flex-wrap flex-row gap-6">
        {data && data.map(({nome, genero, especie, localDesaparecimento, dataDesaparecimento, fotografias, publicacao}: jsonData) => (
            <AnimalCard
              key = {publicacao.id}
              name={nome}
              sex={genero}
              species={especie}
              local={localDesaparecimento}
              date={new Date(dataDesaparecimento).toLocaleString("pt-BR",{ year: 'numeric', month: 'long', day: 'numeric' })}
              image={fotografias[0]}
            />
          ))}
      </div>
    </section>
  )
}

export default Recents
