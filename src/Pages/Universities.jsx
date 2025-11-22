import React, { useEffect, useState } from 'react'
import Table from 'react-bootstrap/Table';

function Universities() {

    let [collage, setCollage] = useState([]);

    useEffect(() => {
        fetch("https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json").
            then((response) => { return response.json() }).then(collagedata => {
                console.log(collagedata); 
                setCollage(collagedata)
            });
    }, [])

    return (
        <>
            <Table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Website</th>
                    </tr>
                </thead>
                <tbody>
                    {collage.map((value,index)=>{
                        return(
                            <tr>
                                <td>{index+1}</td>
                                <td>{value.name}</td>
                                <td><a className='btn btn-outline-primary' href={value["web_pages"][0]} target='_blank'>Visit Site</a></td>
                            </tr>
                        )
                    })}
                </tbody>
            </Table>
        </>
    )
}

export default Universities