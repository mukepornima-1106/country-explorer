import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags,region,cca3")
      .then((res) => res.json())
      .then((data) => {
        console.log("API DATA:", data);
        if (Array.isArray(data)) {
          setCountries(data);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  const filtered = countries.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  );

  console.log("Countries:", countries);
console.log("Filtered:", filtered);


  return (
    <div className="home">
      <h1 className="title-band">🌍 Country Explorer</h1>

      <input
        className="search"
        placeholder="Search country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid">
        {filtered.map((country) => (
          <Link
            key={country.cca3}
            to={`/country/${country.cca3}`}
            className="card"
          >
            <img src={country.flags.svg} />
            <h3>{country.name.common}</h3>
            <p>{country.region}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;

