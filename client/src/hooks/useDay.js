import { useEffect, useState } from 'react';
import { today } from '../lib/date.js';

export function useDay(load) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const fail = (err) => setError(err.response?.data?.message || 'Something went wrong');
  const refresh = () => load(today()).then((res) => setData(res.data)).catch(fail);

  useEffect(() => { refresh(); }, []);

  const save = (request) => {
    setError('');
    return request.then(refresh).catch(fail);
  };
  return { data, error, save };
}