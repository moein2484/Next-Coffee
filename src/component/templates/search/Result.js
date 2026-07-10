import Card from "@/component/modules/Card/Card";
import React from "react";

function Result({ searchResult = [] }) {
  if (!Array.isArray(searchResult) || searchResult.length === 0) {
    return (
      <div className="container-fluid py-5">
        <div className="container">
          <div className="text-center py-5">
            <h2 className="text-muted mb-3">No products found</h2>
            <p className="text-secondary">
              We couldn't find any products matching your search. Try using
              different keywords.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid pt-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <h1 className="mb-5">Hot Coffee</h1>

            {searchResult
              .filter((item) => item.type === "hot")
              .slice(0, 3)
              .map((item) => (
                <Card {...item} key={item.id} />
              ))}
          </div>

          <div className="col-lg-6">
            <h1 className="mb-5">Cold Coffee</h1>

            {searchResult
              .filter((item) => item.type === "cold")
              .slice(0, 3)
              .map((item) => (
                <Card {...item} key={item.id} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Result;
