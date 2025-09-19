import React, { useState } from 'react';
import './Country.css';

const Country = ({ country, handleVisitedCountry, handleVisitedFlags }) => {
  const [visited, setVisited] = useState(false);
  const handleVisited = () => {
    // basic system
    // if (visited) {
    //   setVisited(false);
    // } else {
    //   setVisited(true);
    // }
    // second system
    // setVisited(visited ? false : true);
    // Advace system
    setVisited(!visited);
    handleVisitedCountry(country);
  };
  return (
    <div className={`country ${visited && 'country-visited'}`}>
      <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
      <h3>Name: {country.name.common} </h3>
      <p>Population: {country.population.population}</p>
      <p>
        Area: {country.area.area}{' '}
        {country.area.area > 300000 ? 'Big Country' : 'Small Country'}
      </p>
      <button onClick={handleVisited}>
        {visited ? 'Visited' : 'Not Visited'}
      </button>
      <button
        onClick={() => {
          handleVisitedFlags(country?.flags?.flags?.png);
        }}
      >
        Add flags
      </button>
    </div>
  );
};

export default Country;
