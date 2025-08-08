"use client";
import Link from "next/link";
import React from "react";

const footer_content = {
	footer_list: [
		{
			widgetTitle: "Services",
			navList: [
				{
					text: "Blockchain Devs",
					url: "/featured-items",
				},
				{
					text: "Branding, UX/UI",
					url: "/live-bidding",
				},
				{
					text: "KOLs & Influencers",
					url: "/collections",
				},
				{
					text: "Telegram Mods, Admins",
					url: "/top-seller",
				},
				{
					text: "Crypto Courses",
					url: "/top-buyer",
				},
				{
					text: "Item Details",
					url: "/live-bid/1",
				},
			],
		},
		{
			widgetTitle: "Marketplace",
			navList: [
				{
					text: "Rental Services",
					url: "#",
				},
				{
					text: "Erotic Services",
					url: "#",
				},
				{
					text: "Domain and Hosting",
					url: "#",
				},
				{
					text: "Mobile Services",
					url: "#",
				},
			
				{
					text: "Books",
					url: "#",
				},
				{
					text: "Sport Tips",
					url: "#",
				},
			],
		},
		{
			widgetTitle: "Open Ocean",
			navList: [
				{
					text: "Forums",
					url: "#",
				},
				{
					text: "Blogs",
					url: "#",
				},
				{
					text: "Onion Archive",
					url: "#",
				},
				{
					text: "Hacking",
					url: "#",
				},
				
				{
					text: "Anonimity and Security",
					url: "#",
				},
				{
					text: "Links",
					url: "#",
				},
			],
		},
	],
};

const { footer_list } = footer_content;

const FooterOne = () => {
	return (
		<>
			<footer
				className="footer-area pb-120 pt-120"
				style={{ backgroundImage: `url(/assets/img/bg-img/1.jpg)` }}
			>
				<img
					className="footer-bg-shape"
					src="/assets/img/core-img/shape1.png"
					alt=""
					data-aos="fade-up"
					data-aos-duration="500"
					data-aos-delay="200"
				/>
				<div className="container">
					<div className="row">
						<div className="col-12 col-lg-5">
							<div className="footer-widget-area mb-70 pe-lg-4 pe-xl-5 me-lg-4 me-xl-5 border-end">
								<Link className="d-block mb-4" href="/">
									<img
										className="light-logo"
										src="/assets/img/core-img/logo.png"
										alt=""
									/>
									<img
										className="dark-logo"
										src="/assets/img/core-img/logo-white.png"
										alt=""
									/>
								</Link>
								<p>
								View Contract: 0x 
								</p>
					

								<h5 className="mt-4 mb-3">Join the community</h5>
                
								<div className="footer-social-icon d-flex align-items-center flex-wrap">
									<a
										href="https://telegram.com"
                    target="_blank"
										data-bs-toggle="tooltip"
										data-bs-placement="top"
										title="Telegram"
									>
										<img
											src="/assets/img/core-img/telegram.svg"
											alt=""
										/>
									</a>
									<a
										href="https://twitter.com"
                    target="_blank"
										data-bs-toggle="tooltip"
										data-bs-placement="top"
										title="Twitter"
									>
										<img src="/assets/img/core-img/twitter.svg" alt="" />
									</a>
									<a
										href="https://gitbook.com"
                    target="_blank"
										data-bs-toggle="tooltip"
										data-bs-placement="top"
										title="Gitbook"
									>
										<img
											src="/assets/img/core-img/gitbook.svg"
											alt=""
										/>
									</a>
									<a
										href="https://etherscan.com"
                    target="_blank"
										data-bs-toggle="tooltip"
										data-bs-placement="top"
										title="Etherscan"
									>
										<img
											src="/assets/img/core-img/etherscan.svg"
											alt=""
										/>
									</a>
									<a
										href="https://dextools.io"
                    target="_blank"
										data-bs-toggle="tooltip"
										data-bs-placement="top"
										title="Dextools"
									>
										<img
											src="/assets/img/core-img/dextools.svg"
											alt=""
										/>
									</a>
									<a
										href="https://dexscanner.com"
                    target="_blank"
										data-bs-toggle="tooltip"
										data-bs-placement="top"
										title="Dexscanner"
									>
										<img
											src="/assets/img/core-img/dexscanner.svg"
											alt=""
										/>
									</a>
								</div>

								<div className="newsletter-form mt-5 me-5">
									<form
										className="d-flex align-items-stretch"
										onSubmit={(e) => e.preventDefault()}
									>
										<input
											className="form-control"
											type="email"
											placeholder="Enter email"
										/>
										<button className="btn btn-warning px-3" type="submit">
											Subscribe
										</button>
									</form>
								</div>
							</div>
						</div>

						<div className="col-12 col-lg-7">
							<div className="row g-4">
								{footer_list.map((item, i) => (
									<div key={i} className="col-6 col-sm-4">
										<div className="footer-widget-area mb-70">
											<h5 className="mb-4">{item.widgetTitle}</h5>
											<ul className="list-unstyled mb-0">
												{item.navList.map((list, index) => (
													<li key={index}>
														<Link href={list.url}>{list.text}</Link>
													</li>
												))}
											</ul>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
				<div className="container">
					<div className="copywrite-wrapper d-lg-flex align-items-lg-center justify-content-lg-between">

						<div className="footer-nav">
							<ul className="mb-0 d-flex flex-wrap justify-content-center list-unstyled">
								<li>
									<Link href="/privacy">Privacy Policy</Link>
								</li>
								<li>
									<Link href="/terms">Terms &amp; Conditions</Link>
								</li>
							</ul>
						</div>
					</div>
				</div>
			</footer>
		</>
	);
};

export default FooterOne;
