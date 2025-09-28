import React from "react";
import { Card } from "react-bootstrap";

function NewsCard({ title, description, url, urlToImage }) {
  return (
    <Card className="mb-3 shadow-sm">
      {urlToImage && <Card.Img variant="top" src={urlToImage} alt={title} />}
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Read More
        </a>
      </Card.Body>
    </Card>
  );
}

export default NewsCard;
