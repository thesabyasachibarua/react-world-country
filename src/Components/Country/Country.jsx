
import { useState } from 'react';
import './Country.css'



const Country = ({country, handleVisitedCountries}) => {
    // console.log(handleVisitedCountries)
    // console.log(country)
    const countryName = country.name.common;
    const countryPic = country.flags.flags.png;

    const [visited,setVisited] = useState(false)

    const [countryNum,setCountryNum] = useState(0)

const handleVisit = () =>{
    // console.log("I am visited");
    // setVisited(true);
    // method 1
    // if(visited){
    //     setVisited(false)
    // }
    // else{
    //     setVisited(true)
    // }
    // method 2
    visited ? setVisited(false) : setVisited(true)
    // method 3
    // setVisited(!visited)

    handleVisitedCountries(country)

    if(visited){
        const visitCountry = countryNum + 1;
        setCountryNum(visitCountry);
    }



}


    return (
        <div className={`${visited ? 'country-bg' : 'country'}`}>
            <h3>Name: {countryName}</h3>
            <img src={countryPic} alt="" />
            <h4>Population: {country.population.population}</h4>
            <button onClick={handleVisit}>{visited ? "visited" : "Not Visited"}</button>
        </div>
    );
};

export default Country;