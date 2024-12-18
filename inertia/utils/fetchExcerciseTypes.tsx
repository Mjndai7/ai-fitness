export const exerciseTypes={
	method: 'GET',	
	headers: {
		'x-rapidapi-key': process.env.REACT_APP_RAPID_API_KEY,
		'x-rapidapi-host': 'exercisedb.p.rapidapi.com'
	}
};




export const fetchdata= async (url: string | URL | Request, options: RequestInit | undefined) =>{
const response = await fetch(url, options) ;
const data = await response.json();

return data;

}