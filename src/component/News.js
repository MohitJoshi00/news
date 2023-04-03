import React, { useEffect,useState} from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from 'prop-types';
import InfiniteScroll from "react-infinite-scroll-component";

const News=(props)=>{
  
const [articles, setArticles] = useState([]);
const [loading, setLoading] = useState(true);
let [page, setPage] = useState(1);
const [totalResults, setTotalResults]=  useState(0);
 

const capitalizeFirstLetter=(string)=> {
  return string.charAt(0).toUpperCase() + string.slice(1);
}
const updateNews = async()=>{
  props.setProgress(10)
  const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apikey=2d0d54f40f4e4a06b777f6934d060b48&page=${page}&pageSize=${props.pageSize}`;
  setLoading(true);
  let data = await fetch(url);
  props.setProgress(20)
  let parsedData = await data.json();
  props.setProgress(60)
  // console.log(parsedData);
  setArticles(parsedData.articles)
  setTotalResults(parsedData.totalResults)
  setLoading(false)
  props.setProgress(100);
  props.setProgress(100)
}
useEffect(() => {
  updateNews(); 
  document.title=`Bolt_News-${capitalizeFirstLetter(props.category)}`;
   // eslint-disable-next-line
}, [])


 const fetchMoreData = async () =>{
   const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apikey=2d0d54f40f4e4a06b777f6934d060b48&page=${page+1}&pageSize=${props.pageSize}`;
   setPage(page+1);
    let data = await fetch(url);
    let parsedData = await data.json();
    // console.log(parsedData);
    setArticles(articles.concat(parsedData.articles))
        setTotalResults(parsedData.totalResults)

};

    return (
      <>
          <h2 className=" text-center" style={{marginTop:"90px"}}>
            <span className="badge bg-success">Bolt_News</span> - Top   <span className="badge bg-secondary">{capitalizeFirstLetter(props.category)}</span> headlines
          </h2>
         
          {loading && <Spinner />}

          <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length !== totalResults}
          loader={<Spinner/>}
        >

        <div className="container my-3 ">
        
          <div className="row"> { articles.map((element) => {
                return (
                  <div className="col-md-4" key={element.url}>
                    <NewsItem title={element.title ? element.title : ""} description={element.description ? element.description : "" } imgUrl={element.urlToImage} newsUrl={element.url} source={element.source.name} author={!element.author?"unknown": element.author} publishedAt={new Date(element.publishedAt).toGMTString()}/>
                  </div>
                );
              })}
          </div>
          <hr />
        </div>
        </InfiniteScroll>
      </>
    );

}
News.defaultProps = {
  country: "in",
  pageSize: 5,
  category: "general"
}

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string
}


export default News;
