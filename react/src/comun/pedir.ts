/** fetch no falla con un 404: hay que revisarlo a mano. */
export async function pedir<T>(url: string): Promise<T> {
  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
  return respuesta.json();
}
