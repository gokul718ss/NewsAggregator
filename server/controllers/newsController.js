const fetchNewsFromAPI = require('../services/newsFetcher');
const User = require('../models/user');

exports.getNews = async (req, res) => {
  try {
    const email = req.query.email;
    console.log('Requested email:', email);
    const user = await User.findOne({ email });
    console.log('User found:', user);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    const categories = user.preferences.length > 0 ? user.preferences : ['general'];
    console.log('Categories:', categories);

    let allNews = [];
    for (let category of categories) {
      const news = await fetchNewsFromAPI(category);
      console.log(`Fetched news for category "${category}":`, news); 
      allNews = allNews.concat(news);
    }

    console.log('All news:', allNews);
    res.json({ status: 'ok', articles: allNews.slice(0, 20) }); 
  } catch (err) {
    console.error('Error in getNews:', err);
    res.status(500).json({ msg: 'Failed to fetch news' });
  }
};
