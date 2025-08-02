   import React, { useEffect, useState } from 'react';

   const CountryFlags = () => {
     const [countries, setCountries] = useState([]);
     const [error, setError] = useState(null);

     useEffect(() => {
       const fetchCountries = async () => {
         try {
           const response = await fetch('https://xcountries-backend.azurewebsites.net/all');
           if (!response.ok) {
             throw new Error('Network response was not ok');
           }
           const data = await response.json();
           setCountries(data);
         } catch (err) {
           setError(err);
           console.error("Error fetching data: ", err);
         }
       };

       fetchCountries();
     }, []);

     return (
       <div>
         {error && <p>{error.message}</p>}
         <div style={{ display: 'flex', flexWrap: 'wrap' }}>
           {countries.map((country) => (
             <div key={country.abbr} style={{ margin: '10px', textAlign: 'center' }}>
               <img src={country.flag} alt={`Flag of ${country.name}`} style={{ width: '100px', height: 'auto' }} />
               <p>{country.name}</p>
             </div>
           ))}
         </div>
       </div>
     );
   };

   export default CountryFlags;
   