export const categoryFromId = (id) => {
  switch (id) {
    case 1:
      return "elektronika";
    case 2:
      return "moda";
    case 3:
      return "kozmetika";
    case 4:
      return "potraviny";
    case 5:
      return "domacnost";
    case 6:
      return "zdravie";
    case 7:
      return "hry";
    case 8:
      return "cestovanie";
    case 9:
      return "technologie";
    case 10:
      return "knihy";

    default:
      return "-";
  }
};
