const GOOGLE_API_KEY = 'AIzaSyAJaPTTBRLjfHdgaLpG2ygD0s6Abhy0IkE';

async function lookupPlace(placeId) {
    const response = await fetch(`https://places.googleapis.com/v1/places/${placeId}?fields=id,displayName,formattedAddress,rating,userRatingCount,reviews&key=${GOOGLE_API_KEY}`);
    const data = await response.json();
    return data;
}