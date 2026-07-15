const siteUrl = "https://ygsgdbd.top";

type SeoInput = {
	title?: string;
	description: string;
	path?: string;
	image?: string;
};

export function createSeo({ title, description, path = "/", image }: SeoInput) {
	const pageTitle = title
		? `${title} — YGSGDBD`
		: "YGSGDBD — 独立开发者与软件作品";
	const url = new URL(path, siteUrl).toString();

	return {
		meta: [
			{ title: pageTitle },
			{ name: "description", content: description },
			{ property: "og:title", content: pageTitle },
			{ property: "og:description", content: description },
			{ property: "og:type", content: "website" },
			{ property: "og:url", content: url },
			...(image ? [{ property: "og:image", content: image }] : []),
			{
				name: "twitter:card",
				content: image ? "summary_large_image" : "summary",
			},
		],
		links: [{ rel: "canonical", href: url }],
	};
}
