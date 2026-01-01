import { createContext, useContext, useState } from "react";

const HotelContext = createContext();

export const HotelProvider = ({ children }) => {
  const [hotels, setHotels] = useState([]);
  const [compare, setCompare] = useState(
    JSON.parse(localStorage.getItem("compare")) || []
  );

  const toggleCompare = (hotel) => {
    const updated = compare.find(h => h.id === hotel.id)
      ? compare.filter(h => h.id !== hotel.id)
      : [...compare, hotel];

    setCompare(updated);
    localStorage.setItem("compare", JSON.stringify(updated));
  };

  return (
    <HotelContext.Provider value={{ hotels, setHotels, compare, toggleCompare }}>
      {children}
    </HotelContext.Provider>
  );
};

export const useHotels = () => useContext(HotelContext);
