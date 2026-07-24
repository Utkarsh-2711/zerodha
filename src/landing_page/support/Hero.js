import React from "react";

function Hero() {
    return (
        <section className="support-hero-section">
            <div className="support-hero-container">
                <div className="support-hero-nav">
                    <h4>Support Portal</h4>
                    <a href="">Track Tickets</a>
                </div>

                <div className="support-hero-grid">
                    <div className="support-hero-left">
                        <h1>
                            Search for an answer or browse help topics to create
                            a ticket
                        </h1>

                        <input
                            type="text"
                            placeholder="Eg: how do i activate F&O, why is my order getting rejected.."
                            className="support-search-box"
                        />

                        <div className="support-sub-links">
                            <a href="">Track account opening</a>
                            <a href="">Track segment activation</a>
                            <a href="">Intraday margins</a>
                            <a href="">Kite user manual</a>
                        </div>
                    </div>

                    <div className="support-hero-right">
                        <h2>Featured</h2>
                        <ol>
                            <li>
                                <a href="">
                                    Current Takeovers and Delisting - January
                                    2024
                                </a>
                            </li>
                            <li>
                                <a href="">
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
