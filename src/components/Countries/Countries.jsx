import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css';

const Countries = ({ countriesPromise }) => {
  const [visitedCountry, setVisitedCountry] = useState([]);
  const [visitedFlags, setVisitedFlags] = useState([]);

  const handleVisitedCountry = (country) => {
    console.log('click', country);
    const totalVisitedCountries = [...visitedCountry, country];
    setVisitedCountry(totalVisitedCountries);
  };

  const handleVisitedFlags = (flag) => {
    // console.log('click', flag);
    const newVisitedFlags = [...visitedFlags, flag];
    setVisitedFlags(newVisitedFlags);
  };

  const allCountries = use(countriesPromise);
  const countries = allCountries.countries;

  return (
    <div>
      <h1>In the Countries</h1>
      <h4>Visited Countries: {visitedCountry.length}</h4>
      <h4>Total Visited Flags: {visitedFlags.length}</h4>

      <ol>
        {visitedCountry.map((country) => (
          <li key={country.cca3.cca3}>{country.name.common}</li>
        ))}
      </ol>
      <div className="visited-flags">
        {visitedFlags.map((flag, i) => (
          <img key={i} src={flag}></img>
        ))}
      </div>
      <div className="countries">
        {countries.map((country) => (
          <Country
            key={country.ccn3.ccn3}
            country={country}
            handleVisitedCountry={handleVisitedCountry}
            handleVisitedFlags={handleVisitedFlags}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
