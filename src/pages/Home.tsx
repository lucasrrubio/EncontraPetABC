import React from 'react'
import Hero from '../sections/hero/hero'
import Recents from '../sections/recents/recents'
import useFetch from '../hooks/useFetch'

const Home = () => {
  const {data, error, loading, request } = useFetch();

  const url: string = 'http://localhost:5000/animais/encontrados';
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
  }, [request])

  return (
    <>
      <Hero />
      <main className="conteudo">
        <Recents text="Encontrados Recentemente" status="encontrado">
          
        </Recents>
        <Recents text="Perdidos Recentemente" status="perdido">

        </Recents>
      </main>
    </>
  );
}

export default Home