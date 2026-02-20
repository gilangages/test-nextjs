export const getAllSkills = async () => {
  return await fetch(`${process.env.NEXT_PUBLIC_API}/skills`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });
};
