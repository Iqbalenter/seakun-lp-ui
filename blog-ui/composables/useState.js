export const useCategoryMenu = () =>
  useState("menus", () => [
    {
      name: "Semua",
      uid: "",
    },
  ]);

export const useSearchBlog = () => useState("searchBlog", () => "");
