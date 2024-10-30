export const categoryFromId = (id) => {
  console.log(id);
  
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
    case 11:
      return "sluzby";
    case 12:
      return "cars";
    case 13:
      return "hotels";
    case 14:
      return "restaurants";
    case 15:
      return "ine";

    default:
      return "-";
  }
};
