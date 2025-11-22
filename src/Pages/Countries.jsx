import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";

function Countries() {
  let [contries, setContries] = useState([]);
  let [query, setQuery] = useState("");
  let navigate = useNavigate();

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,alpha2Code,alpha3Code,capital,independent,region,population,borders,capitalInfo"
    )
      .then((response) => {
        return response.json();
      })
      .then((countrydata) => {
        setContries(countrydata);
      });
  }, []);

  console.log(query);
  

  function handelsubmit(e) {
    e.preventDefault();
    navigate(`/searchCountry?query=${query}`);
  }

  return (
    <>
      <Container>
        <div className="text-right mt-4">
          <form onSubmit={handelsubmit}>
            <input
              onChange={(e)=>{
                setQuery(e.target.value)
            }}
              type="text"
              className="w-25 p-1"
              placeholder="Search for Country..."
            />

          </form>
        </div>
      </Container>
      {/* furniture section */}
      <section className="furniture_section layout_padding">
        <div className="container">
          <div className="heading_container">
            <h2>All Countries</h2>
            <p>
              which don't look even slightly believable. If you are going to use
              a passage of Lorem Ipsum, you need to be sure there isn't an
            </p>
          </div>
          <div className="row">
            {contries.map((country) => {
              return (
                <div className="col-md-6 col-lg-4">
                  <div className="box">
                    <div className="img-box">
                      <img src={country.flags.png} alt />
                    </div>
                    <div className="detail-box">
                      <h5>{country.name.official}</h5>
                      <div className="price_box">
                        <h6 className="price_heading">
                          <span>{country.name.common}</span>
                        </h6>
                        <Link
                          className="text-decoration-none"
                          to={`/details?country=${country.name.common}`}
                        >
                          view details
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* end furniture section */}
    </>
  );
}

export default Countries;
