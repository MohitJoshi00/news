import React from 'react'

const NewsItem=(props)=> {

    let { title, description, imgUrl, newsUrl,source, author ,publishedAt } = props
    return (
      <div>
        <div className="card m-auto" >


        <div style={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                        position: 'absolute',
                        right: '0'
                    }}>

        <span className="badge rounded-pill bg-danger">{source}  </span>
        </div> 
        
          <img src={!imgUrl ? "https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8bmV3c3xlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60" : imgUrl} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{description}</p>
            <p className="card-text"><small className="text-muted">by {author} on {publishedAt}</small></p>
            <a href={newsUrl} rel="noreferrer" target="_blank" className="btn btn-sm btn-dark">Read More</a>
         
          </div>

        </div>

      </div>
    )

}

export default NewsItem