export async function fetchdata() {
  const res = await fetch("https://meowfacts.herokuapp.com/");
  if (!res.ok) throw new Error("failed to fetch");

  return res.json();
}

let URL = "https://meowfacts.herokuapp.com/";

export function fetchtester() {
  return fetch(URL)
    .then((res) => res.json())
    .then((data) => data);
}
