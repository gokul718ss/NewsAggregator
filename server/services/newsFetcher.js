const axios = require('axios');
const API_KEY = process.env.NEWS_API_KEY;
console.log('Loaded NEWS_API_KEY:', API_KEY); 

const fetchNewsFromAPI = async (category = 'general') => {
  try {
    if (!API_KEY) {
      console.error('NEWS_API_KEY is not set in environment variables.');
      return [];
    }
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&pageSize=10&apiKey=${API_KEY}`;
    console.log('Fetching news from:', url); 
    const response = await axios.get(url);
    console.log('NewsAPI response:', response.data); 
    return response.data.articles;
  } catch (error) {
    console.error('Error fetching news:', error.message);
    return [];
  }
};

module.exports = fetchNewsFromAPI;
