export const fetchData = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_JIKAN}/top/anime?limit=9`
  );
  const data = await response.json();
  return data;
};

export const fetchDataById = async (id) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_JIKAN}/anime/${id}`
  );
  const data = await response.json();

  return data.data;
};

export const fetchDataByIdRecomendations = async (id) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_JIKAN}/anime/52991/recommendations`
  );
  const data = await response.json();

  return data;
};

export const fetchDataByIdNews = async (id) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_JIKAN}/anime/${id}/news`
  );
  const data = await response.json();

  return data;
};
