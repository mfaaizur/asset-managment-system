import { eraseCookie } from "@/lib/cookieManger";
import { token } from "@/lib/utils";

export const apiFetch = (path: string, init?: RequestInit): Promise<Response> =>
  fetch(process.env.NEXT_PUBLIC_API_URL + path, {
    headers: {
      Authorization: "Bearer " + token(),
      "Content-Type": "application/json",
    },
    ...init,
  })
  .then((response) => {
    if (!response.ok) {

      if(['401'].includes(String(response.status))){
        eraseCookie("accessToken")
        window.location.href = "/login"
      }

      throw new Error(response.statusText);
    }
    return response;
  });

export const apiGet = async <T>(
  path: string,
  init?: RequestInit
): Promise<T> => {
  const response = await apiFetch(path, init);

  // if (!response.ok) {
  //   //console.log(['401'].includes(String(response.status)),"hamza")
  //   if(['401'].includes(String(response.status))){
  //     eraseCookie("accessToken")
  //     window.location.href = "/login"
  //   }
  //   throw new Error(response.statusText);
  // }

  return response.json() as T;
};

export const apiPost = async <T>(
  path: string,
  data: {} | [],
  init?: RequestInit
): Promise<T> => {
  const response = await apiFetch(path, {
    ...init,
    method: "POST",
    body: JSON.stringify(data)
  });

  // if (!response.ok) {
  //   if(['401'].includes(String(response.status))){
  //     eraseCookie("accessToken")
  //     window.location.href = "/login"
  //   }
  //   throw new Error(response.statusText);
  // }

  return response.json() as T;
};

export const apiPut = async <T>(
  path: string,
  init?:   RequestInit
): Promise<T> => {
  const response = await apiFetch(path, {
      ...init,  
      method: "PUT"
    });

  // if (!response.ok) {
  //   //console.log(['401'].includes(String(response.status)),"hamza")
  //   if(['401'].includes(String(response.status))){
  //     eraseCookie("accessToken")
  //     window.location.href = "/login"
  //   }
  //   throw new Error(response.statusText);
  // }

  return response.json() as T;
};