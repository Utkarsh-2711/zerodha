import React from "react";

function Universe() {
    return (
        <div className="container mt-5">
            <div className="row text-center">
                <h1>The Zerodha Universe</h1>
                <p>
                    Extend your trading and investment experience even further
                    with our partner platforms
                </p>

                <div className="col-4 mt-5 p-3">
                    <img
                        src="media/images/smallcaseLogo.png"
                        style={{
                            width: "198.95px",
                            height: "51.99px",
                            objectFit: "contain",
                        }}
                    />
                    <p className="text-small text-muted">
                        Thematic investment platform
                    </p>
                </div>

                <div className="col-4 mt-5 p-3">
                    <img
                        src="media/images/streakLogo.png"
                        style={{
                            width: "198.95px",
                            height: "51.99px",
                            objectFit: "contain",
                        }}
                    />
                    <p className="text-small text-muted">
                        Algo & strategy platform
                    </p>
                </div>

                <div className="col-4 mt-5 p-3">
                    <img
                        src="media/images/sensibullLogo.svg"
                        style={{
                            width: "198.95px",
                            height: "51.99px",
                            objectFit: "contain",
                        }}
                    />
                    <p className="text-small text-muted">
                        Options trading platform
                    </p>
                </div>

                <div className="col-4 mt-5 p-3">
                    <img
                        src="media/images/zerodhaFundhouse.png"
                        style={{
                            width: "198.95px",
                            height: "51.99px",
                            objectFit: "contain",
                        }}
                    />
                    <p className="text-small text-muted">Asset management</p>
                </div>

                <div className="col-4 mt-5 p-3">
                    <img
                        src="media/images/goldenpiLogo.png"
                        style={{
                            width: "198.95px",
                            height: "51.99px",
                            objectFit: "contain",
                        }}
                    />
                    <p className="text-small text-muted">
                        Bonds trading platform
                    </p>
                </div>

                <div className="col-4 mt-5 p-3">
                    <img
                        src="media/images/dittoLogo.png"
                        style={{
                            width: "198.95px",
                            height: "51.99px",
                            objectFit: "contain",
                        }}
                    />
                    <p className="text-small text-muted">Insurance</p>
                </div>
                <button
                    className="btn btn-primary btn-lg px-5 py-3 fs-5 d-block mx-auto"
                    style={{ width: "220px", maxWidth: "100%" }}>
                    Signup Now
                </button>
            </div>
        </div>
    );
}

export default Universe;
