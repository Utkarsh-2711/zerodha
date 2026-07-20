import React from "react";

function Hero() {
    return (
        <div className="container p-4 p-md-5 text-center mb-5">
            <div className="row justify-content-center">
                <div className="col-12 col-md-10 col-lg-8">
                    <img
                        src="media/images/homeHero.png"
                        alt="HeroImage"
                        className="img-fluid mb-4 mb-md-5 mx-auto d-block"
                        style={{
                            maxHeight: "450px",
                            width: "auto",
                            objectFit: "contain",
                        }}
                    />
                </div>
            </div>

            <h1 className="mt-4 mt-md-5 display-5 fw-bold">
                Invest in everything
            </h1>

            <p className="lead text-muted mb-4">
                Online platform to invest in stocks, derivatives, mutual funds,
                and more
            </p>

            <button
                className="btn btn-primary btn-lg px-5 py-3 fs-5 d-block mx-auto"
                style={{ width: "220px", maxWidth: "100%" }}>
                Signup Now
            </button>
        </div>
    );
}

export default Hero;
