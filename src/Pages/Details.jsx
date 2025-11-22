import { useEffect, useState } from "react";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import { Col, Container, Row, Table } from "react-bootstrap";
import { data, useLocation } from "react-router-dom";

function Details() {
  const location = useLocation();
  const queryParms = new URLSearchParams(location.search);
  const countryname = queryParms.get("country");
  console.log(countryname);

  const [countryDetails, secountryDetails] = useState(null);
  const [universities,setuniversities] = useState([]);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${countryname}`)
      .then((response) => response.json())
      .then((data) => {
        secountryDetails(data[0]);
      })
      .catch((err) => console.error("Country fetch error", err));
  }, [countryname]); 

  useEffect(()=>{
    if(!countryname) return;
    fetch(`http://universities.hipolabs.com/search?country=${countryname}`)
    .then((res)=> res.json())
    .then((data)=> setuniversities(data))
    .catch((err)=> console.error("Universite fetch error :",err));
  },[countryname])

  console.log(countryDetails);

  return (
    <>
      <Container>
        <Tabs
          defaultActiveKey="profile"
          id="uncontrolled-tab-example"
          className="mb-3 my-3"
        >
          <Tab eventKey="Country Details" title="Country Details">
            {countryDetails ? 
              <>
                <Row>
                  <Col md="6 my-5 text-center">
                    <img src={countryDetails.flags.png} alt="" />
                  </Col>

                  <Col md="6 my-5">
                    <h5>
                      <b>Official Name : </b> {countryDetails.name.official}
                    </h5>
                    <h6>
                      <b>Name</b> : {countryDetails.name.common}
                    </h6>
                    <p>
                      <b>capital</b> : {countryDetails.capital}
                    </p>
                    <p>
                      <b>region</b> : {countryDetails.region}
                    </p>
                    <p>
                      <b>population</b> : {countryDetails.population}
                    </p>
                    <p>
                      <b>Independent</b> :{" "}
                      {countryDetails.independent ? "Yes" : "No"}
                    </p>
                  </Col>
                </Row>
              </>
             : 
              <>
                <p className="fs-3">Country Details Fetching</p>
              </>
            }
          </Tab>
          <Tab eventKey="Universites" title="Universites">
            <Table>
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Name</th>
                  <th>Website</th>
                </tr>
              </thead>
              <tbody>
          
                {universities.length > 0 ? <>
                  {universities.map((value, index) => {
                  return (
                    <tr>
                      <td>{index + 1}</td>
                      <td>{value.name}</td>
                      <td>
                        <a
                          className="btn btn-outline-primary"
                          href={value["web_pages"][0]}
                          target="_blank"
                        >
                          Visit Site
                        </a>
                      </td>
                    </tr>
                  );
                })}
                </> : <><p className="text-center ms-5 mt-5 fs-3">Not Found...</p></>}

              </tbody>
            </Table>
          </Tab>
        </Tabs>
      </Container>
    </>
  );
}

export default Details;
