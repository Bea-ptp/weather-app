 function SearchBar({ city, setCity, onSearch, placeholder, searchLabel }) { // receives all props from SearchBar in App.js
  return (
    <div>
      <input
        type="text"
        placeholder={placeholder} // is translated
        value={city} // what the user typed 
        onChange={(e) => setCity(e.target.value)} // update the city when typing 
      />
      <button onClick={onSearch}>{searchLabel}</button> {/* is translated */}
    </div>
  );
}

export default SearchBar;  



