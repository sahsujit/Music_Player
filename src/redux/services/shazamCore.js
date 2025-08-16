import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
// const options = {
//   method: 'GET',
//   headers: {
//     'x-rapidapi-host': 'shazam-core.p.rapidapi.com',
//     'x-rapidapi-key': 'af5c13f0cfmsh87bcde0562b805ep178868jsn89e047cd3142'
//   }
// };

// fetch('https://shazam-core.p.rapidapi.com/v1/charts/world?country_code=DZ', options)
//   .then(response => response.json())
//   .then(response => console.log(response))
//   .catch(err => console.error(err));


export const shazamCoreApi = createApi({
    reducerPath: 'shazamCoreApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://shazam-core.p.rapidapi.com/v1',
        prepareHeaders: (headers) => {
            headers.set('X-RapidAPI-Key', import.meta.env.import.meta.env.VITE_SHAZAM_CORE_RAPID_API_KEY);
            return headers;
        },
    })
})