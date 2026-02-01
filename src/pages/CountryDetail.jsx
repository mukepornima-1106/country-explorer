import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./CountryDetail.css";


function CountryDetail() {
  const { code } = useParams();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/alpha/${code}`)
      .then((res) => res.json())
      .then((data) => setCountry(data[0]));
  }, [code]);

  if (!country) return <p>Loading...</p>;

  return (
    <div className="detail-page">
  <h1>{country.name.common}</h1>
  <img className="detail-flag" src={country.flags.svg} />

  <div className="info">
    <div>Capital: {country.capital?.[0]}</div>
    <div>Region: {country.region}</div>
    <div>Population: {country.population.toLocaleString()}</div>
  </div>
  <iframe
  className="country-map"
  src={`https://maps.google.com/maps?q=${country.latlng[0]},${country.latlng[1]}&z=5&output=embed`}
  loading="lazy"
></iframe>

</div>

  );
}

export default CountryDetail;
