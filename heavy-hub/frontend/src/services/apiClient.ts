// Contient fetchJson<T>(). 
// Elle pourra être réutilisée par toutes les pages, sans dupliquer les appels HTTP.


export async function fetchJson<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(
      `Erreur HTTP ${response.status} lors de la requête vers ${url}`
    );
  }

  return (await response.json()) as T;
}
