 
 
interface DataType  {
  id: number;
  title: string;
  link: string;
  has_dropdown: boolean;
  sub_menus?: {
      link: string;
      title: string;
      inner_has_dropdown?: boolean;
      inner_sub?: {
        link: string,
        title: string,
      }[];
  }[];
}

// menu data
const menu_data:DataType[] = [
	{
		id: 1,
		title: "OPEN OCEAN $OOM",
		link: "/",
		has_dropdown: false,
	},
	{
		id: 2,
		title: "BLOCKCHAIN LISTING",
		link: "#",
		has_dropdown: true,
		sub_menus: [
			{ link: "/explore-1", title: "Blockchain Devs" },
			{ link: "/explore-2", title: "Branding, UX/UI" },
			{ link: "/explore-3", title: "KOLs and Influencers" },
			{ link: "/explore-4", title: "Telegram Mods, Adminss" },
			{ link: "/featured-items", title: "Featured Products" },
			{ link: "/explore-5", title: "Community Managers" },
			{ link: "/explore-6", title: "Content Creators" },
			{ link: "/explore-7", title: "Marketing & PR" },
			{ link: "/explore-8", title: "Social Media Managers" },
			{ link: "/explore-9", title: "Graphic Designers" },
			{ link: "/explore-10", title: "Web3 Developers" },
			{ link: "/explore-11", title: "Smart Contract Auditors" },
			{ link: "/explore-12", title: "SEO Specialists" },
			{ link: "/explore-13", title: "Copywriters" },
			{ link: "/explore-14", title: "Video Editors" },
			/*{ link: "/live-bidding", title: "Live Auctions" },
			{ link: "/collections", title: "Collections" },
			{ link: "/top-seller", title: "Top Seller" },
			{ link: "/top-buyer", title: "Top Buyer" },
			{ link: "/item-details", title: "Item Details" },*/
		],
	},
	{
		id: 3,
		title: "SERVICES",
		link: "#",
		has_dropdown: true,
		sub_menus: [
			{ link: "/explore-15", title: "Rental Services" },
			{ link: "/explore-16", title: "Anon Domains and Hosting" },
			{ link: "/explore-17", title: "Mobile, Esim" },
			{ link: "/explore-18", title: "Erotic Services" },
			{ link: "/explore-19", title: "Betting tips" },
			{ link: "/explore-20", title: "Rare books" },
			{ link: "/explore-21", title: "Vynil" },
			/*{ link: "/live-bidding", title: "Live Auctions" },
			{ link: "/collections", title: "Collections" },
			{ link: "/top-seller", title: "Top Seller" },
			{ link: "/top-buyer", title: "Top Buyer" },
			{ link: "/item-details", title: "Item Details" },*/
		],
	},
	{
		id: 4,
		title: "MY ACCOUNT",
		link: "#",
		has_dropdown: true,
		sub_menus: [
			{ link: "/my-profile", title: "Sign up" },
			{ link: "/dashboard", title: "Dashboard" },
			{ link: "/my-items", title: "My Items" },
			{ link: "/my-wallet", title: "My Wallet" },
			{ link: "/notifications", title: "Notifications" },
			{ link: "/settings", title: "Settings" },
		],
	},
	{
		id: 5,
		title: "BECOME VENDOR",
		link: "#",
		has_dropdown: true,
		sub_menus: [
			{ link: "/connet-wallet", title: "Connect Wallet" },
			{ link: "#",
				title: "Authentification",
				inner_has_dropdown: true,
				inner_sub: [
					{ link: "/register", title: "Register" },
					{ link: "/login", title: "Login" },
					{ link: "/forget-password", title: "Forget Password" },
				],
			},
			{ link: "/author", title: "Vendor Profile" },
			{ link: "/activity", title: "Activity" },
			{ link: "/create-new", title: "Add New Items" },


			/*{
				link: "#",
				title: "About Us",
				inner_has_dropdown: true,
				inner_sub: [
					{ link: "/about", title: "About Us" },
					{ link: "/contact", title: "Contact" },
					{ link: "/coming-soon", title: "Coming Soon" },
					{ link: "/newsletter", title: "Newsletter" },
					{ link: "/privacy", title: "Privacy Policy" },
					{ link: "/terms", title: "Terms" },
					{ link: "/help-center", title: "Help Center" },
					{ link: "/help-questions", title: "All Questions" },
					{ link: "/question-details", title: "Question Details" },
				],
			},*/
			
		],
	},
];
export default menu_data;
