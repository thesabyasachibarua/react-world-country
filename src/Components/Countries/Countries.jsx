import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './countries.css'

const Countries = ({countriesPromise}) => {

    const countryPromiseData = use(countriesPromise)

    const countryData = countryPromiseData.countries;
    // console.log(countryData)
//   console.log(Array.isArray(countryData))

    const [visitedCountries, setVisitedCountries] = useState([])

    const handleVisitedCountries = (country) =>{
        // console.log("visited countries were clicked",country)

        const newCountries = [...visitedCountries, country];
        setVisitedCountries(newCountries)
    }

    return (
        <div>
            <h3>Countries: {countryData.length}</h3>
            <h3>Total Visited Countries: {visitedCountries.length}</h3>
            <ol>
                {visitedCountries.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)}
            </ol>
            <div className='countries'>
                {
                countryData.map(country => <Country key={country.cca3.cca3} country={country} handleVisitedCountries={handleVisitedCountries}></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;