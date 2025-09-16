import React, { Component } from "react";
import NewsItems from "./NewsItems";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";
import Spinner from "./Spinner";
import { testNews } from "./data";

export class News extends Component {
  static defaultProps = {
    country: "us",
    pageSize: 8,
    category: "general",
  };

  capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  static propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
  };

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: true,
      page: 1,
      totalResults: 0,
    };
    document.title = `${this.capitalizeFirstLetter(
      this.props.category
    )} - NewsMonkey`;
  }

  // Load initial articles based on category and pageSize
  async updateNews() {
    this.props.setProgress(10);

    setTimeout(() => {
      // Filter articles by category
      const filtered = testNews.filter(
        (article) => article.category === this.props.category
      );

      // Load only articles for the current page
      const slicedArticles = filtered.slice(0, this.props.pageSize);

      this.setState(
        {
          articles: slicedArticles,
          totalResults: filtered.length,
          loading: false,
          page: 1,
        },
        () => this.props.setProgress(100)
      );
    }, 500);
  }

  async componentDidMount() {
    this.updateNews();
  }

  // Load more data on scroll
  fetchMoreData = () => {
    // Filter all articles for this category
    const filtered = testNews.filter(
      (article) => article.category === this.props.category
    );

    // Calculate next page
    const nextPage = this.state.page + 1;

    // Calculate next batch of articles to load
    const start = (nextPage - 1) * this.props.pageSize;
    const end = start + this.props.pageSize;
    const nextArticles = filtered.slice(start, end);

    // Append next batch
    this.setState({
      articles: this.state.articles.concat(nextArticles),
      page: nextPage,
    });
  };

  render() {
    const { articles, totalResults } = this.state;

    return (
      <>
        <h1 className="text-center " style={{ marginTop: "90px" }}>
          News App - Top {this.capitalizeFirstLetter(this.props.category)}{" "}
          Headlines
        </h1>
        {this.state.loading && <Spinner />}
        <InfiniteScroll
          dataLength={articles.length} // length of loaded articles
          next={this.fetchMoreData}
          hasMore={articles.length < totalResults} // stop when all loaded
          loader={<Spinner />}
        >
          <div className="container">
            <div className="row my-5">
              {articles.map((element, index) => {
                return (
                  <div className="col-md-4" key={element.url + index}>
                    <NewsItems
                      title={element.title ? element.title.slice(0, 45) : ""}
                      description={
                        element.description ? element.description.slice(0, 80) : ""
                      }
                      imageUrl={element.urlToImage}
                      newsUrl={element.url}
                      author={element.author}
                      date={element.publishedAt}
                      source={element.source.name}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </InfiniteScroll>
      </>
    );
  }
}

export default News;
