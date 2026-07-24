import React from "react";

function Hero() {
    return (
        <section 
            className="container-fluid text-white" 
            id="supportHero" 
            style={{ 
                backgroundColor: "#387ed1", 
                paddingTop: "60px", 
                paddingBottom: "90px",
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
            }}
        >
            <div className="container" style={{ maxWidth: "1050px" }}>
                
                {/* Navbar Row */}
                <div className="d-flex justify-content-between align-items-center mb-5">
                    <h4 className="fs-5 fw-normal m-0" style={{ opacity: "0.95", fontSize: "1.15rem" }}>
                        Support Portal
                    </h4>
                    <a 
                        href="" 
                        className="text-white text-decoration-underline" 
                        style={{ fontSize: "1rem", opacity: "0.95" }}
                    >
                        Track Tickets
                    </a>
                </div>

                {/* Content Grid */}
                <div className="row pt-2">
                    
                    {/* Left Column: Heading, Search Input & Sub-Links */}
                    <div className="col-12 col-md-6 pe-md-4">
                        <h1 
                            className="fw-normal mb-4" 
                            style={{ 
                                fontSize: "1.85rem", 
                                lineHeight: "1.5", 
                                maxWidth: "440px",
                                color: "#ffffff"
                            }}
                        >
                            Search for an answer or browse help topics to create a ticket
                        </h1>
                        
                        {/* Styled Search Input Box */}
                        <div className="mb-4">
                            <input 
                                type="text"
                                placeholder="Eg: how do i activate F&O, why is my order getting rejected.." 
                                className="form-control border-0 rounded-1 shadow-none"
                                style={{ 
                                    padding: "20px 24px", 
                                    fontSize: "14px", 
                                    color: "#444",
                                    width: "100%",
                                    maxWidth: "480px",
                                    height: "54px",
                                    backgroundColor: "#ffffff"
                                }}
                            />
                        </div>

                        {/* Flex Sub Links (Perfect Wrap & Spacing) */}
                        <div 
                            className="d-flex flex-wrap align-items-center mt-2" 
                            style={{ 
                                maxWidth: "480px", 
                                gap: "12px 18px",
                                fontSize: "14px"
                            }}
                        >
                            <a href="" className="text-white text-decoration-underline">Track account opening</a>
                            <a href="" className="text-white text-decoration-underline">Track segment activation</a>
                            <a href="" className="text-white text-decoration-underline">Intraday margins</a>
                            <a href="" className="text-white text-decoration-underline">Kite user manual</a>
                        </div>
                    </div>

                    {/* Right Column: Featured Section */}
                    <div className="col-12 col-md-6 ps-md-5 mt-5 mt-md-0 d-flex flex-column justify-content-start align-items-start">
                        <h2 
                            className="fw-normal mb-3" 
                            style={{ fontSize: "1.4rem", letterSpacing: "0.2px" }}
                        >
                            Featured
                        </h2>
                        <ol 
                            className="ps-3 m-0" 
                            style={{ 
                                lineHeight: "2.6", 
                                fontSize: "14.5px"
                            }}
                        >
                            <li className="mb-2">
                                <a href="" className="text-white text-decoration-underline">
                                    Current Takeovers and Delisting - January 2024
                                </a>
                            </li>
                            <li>
                                <a href="" className="text-white text-decoration-underline">
                                    Latest Intraday leverages - MIS & CO
                                </a>
                            </li>
                        </ol>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Hero;
