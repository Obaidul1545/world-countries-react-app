import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css';

const Countries = ({ countriesPromise }) => {
  const [visitedCountry, setVisitedCountry] = useState([]);

  const handleVisitedCountry = (country) => {
    console.log('click', country);
    const totalVisitedCountries = [...visitedCountry, country];
    setVisitedCountry(totalVisitedCountries);
  };

  const allCountries = use(countriesPromise);
  const countries = allCountries.countries;

  return (
    <div>
      <h1>In the Countries</h1>
      <h4>Visited Countries: {visitedCountry.length}</h4>
      <div className="countries">
        {countries.map((country) => (
          <Country
            key={country.ccn3.ccn3}
            country={country}
            handleVisitedCountry={handleVisitedCountry}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
