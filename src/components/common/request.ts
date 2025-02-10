export const apiFetch = (path: string, init?: RequestInit): Promise<Response> => fetch(process.env.NEXT_PUBLIC_API_URL + path, init);

export const apiGet = async <T>(path: string, init?: RequestInit): Promise<T> => {
  const response = await apiFetch(path, init);
 
  if (!response.ok) {
    throw new Error(response.statusText)
  }
 
  return response.json() as T;
}

export const apiPost = async <T>(path: string, data: {} | [], init?: RequestInit): Promise<T> => {
  const response = await apiFetch(path, {
    method: "POST",
    mode: "no-cors",
    headers: {
      Accept: '*/*',
     'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
    ...init
  })

  if (!response.ok) {
    throw new Error(response.statusText)
  }
 
  return response.json() as T;
}