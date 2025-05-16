import React from 'react'

const useFetch = () => {
  const [data, setData] = React.useState<any>(null);
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const request = React.useCallback(async (url: string, options: RequestInit) => {
    let response;
    let json;
    try {
      setError('');
      setLoading(true);
      response = await fetch(url, options);
      json = await response.json();
      if(response.ok === false) throw new Error(json.message);
    } catch (e) {
      json = null;
      if (e instanceof Error) setError(e.message);
    } finally {
      setData(json);
      setLoading(false);
      return {response, json};
    }
  }, [])
  
  return {
    data, setData, loading, error, request,
  };
}

export default useFetch