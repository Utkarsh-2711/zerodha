import React from "react";

function OpenAccount() {
    return (
        <div className="container py-5 text-center mb-5">
            <div className="row justify-content-center">
                <div className="col-12 col-md-8 col-lg-6">
                    <h1 className="mt-4 display-5 fw-bold text-dark">
                        Open a Zerodha account
                    </h1>
                    <p className="lead text-muted my-4">
                        {/* Direct ₹ ya &#8377; dono me se kuch bhi use karein, SEO same rahega */}
                        Modern platforms and apps ₹0 investments, and flat ₹20
                        intraday and F&O trades.
                    </p>
                    <button
                        className="btn btn-primary btn-lg px-5 py-3 fs-5"
                        style={{ width: "220px", maxWidth: "100%" }}>
                        Sign up Now
                    </button>
                </div>
            </div>
        </div>
    );
}

export default OpenAccount;
