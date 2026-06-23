import React,{useEffect, useState} from 'react'

function Fetch() {
    const [data, setData] = useState(null);
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/todos/')
            .then((response) => response.json())
            .then((result) => setData(result))
            .catch((error) => console.error('Error fetching data:', error));
    }, []);

    return (
         <div>
            {data?(
                <u1>
                    {data.map((item)=>
                    (
                        <li key={item.id}>{item.title}-{item.id}</li>
                    ))}
                </u1>):
                (<p>Loading...</p>)} 
         </div>
    );
};

export default Fetch