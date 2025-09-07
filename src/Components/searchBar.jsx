import React from "react";
import { IoIosSearch } from "react-icons/io";

const SearchFilter = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="Search-filter">
       <IoIosSearch className="search-icon" />
      <input className="Search-Filter-input"
        type="text"
        placeholder= "Search by title..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
};

export default SearchFilter;
