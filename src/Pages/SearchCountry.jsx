import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Container from "react-bootstrap/Container";

function SearchCountry() {
  let [contries, setContries] = useState([]);
  let quary = useLocation().search.split("=")[1];
  console.log(quary);
  
  useEffect(() => {
    if (!quary) return;
    fetch(`https://restcountries.com/v3.1/name/${quary}`)
      .then((response) => {
        return response.json();
      })
      .then((countrydata) => {
        setContries(countrydata);
      });
  }, []);

  return (
    <>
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

export default SearchCountry;
